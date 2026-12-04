import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  getAvailableTiers,
  getServiceStartingPrice,
  calculatePackageQuote,
  formatUSD,
  buildPackageOrderUrl
} from '../utils/livePricing.js';
import { getPackageSizeInfo } from '../utils/packageSizeUtils.js';

const active = (id, service_type, price, display_order = 1) => ({ id, service_type, price, display_order, title: id, is_active: true });

test('starting prices come from active administrator tiers, never hard-coded defaults', () => {
  const tiers = [
    active('emb-st', 'embroidery', 15, 2),
    active('emb-basic', 'embroidery', 5, 1),
    active('vec-basic', 'vector_art', 15),
    active('pat-basic', 'patches', 3.50),
    { ...active('old', 'embroidery', 1), is_active: false }
  ];
  assert.equal(getServiceStartingPrice(tiers, 'embroidery'), 5);
  assert.equal(getServiceStartingPrice(tiers, 'vector'), 15);
  assert.equal(getServiceStartingPrice(tiers, 'patch'), 3.5);
  assert.deepEqual(getAvailableTiers(tiers, 'embroidery').map(t => t.id), ['emb-basic', 'emb-st']);
  assert.equal(getServiceStartingPrice([], 'embroidery'), null);
  assert.equal(formatUSD(null), 'Pricing unavailable');
  assert.equal(formatUSD(5), '$5.00');
});

test('quote has consistent quantity, subtotal, rush and patch minimum', () => {
  const emb = active('emb-basic', 'embroidery', 5);
  assert.deepEqual(calculatePackageQuote({ tier: emb, service: 'embroidery', quantity: 2, isRush: true }), {
    unitPrice: 5, subtotal: 10, rush: 10, total: 20, quantity: 2, patchPieces: undefined, tierTitle: 'emb-basic'
  });
  const patch = active('pat-basic', 'patches', 3.5);
  assert.equal(calculatePackageQuote({ tier: patch, service: 'patch', quantity: 50, isRush: true }).total, 200);
  assert.equal(calculatePackageQuote({ tier: patch, service: 'patch', quantity: 49 }), null);
  assert.equal(calculatePackageQuote({ tier: emb, service: 'embroidery', quantity: -2 }), null);
  assert.equal(calculatePackageQuote({ tier: emb, service: 'patch', quantity: 50 }), null);
  assert.equal(calculatePackageQuote({ tier: null, service: 'embroidery', quantity: 1 }), null);
});

test('VIP studio offer reduces only eligible order subtotal, not rush fees', () => {
  const emb = active('emb-basic', 'embroidery', 12.50);
  const quote = calculatePackageQuote({ tier: emb, service: 'embroidery', quantity: 2, isRush: true, discountPercent: 10 });
  assert.equal(quote.subtotal, 25);
  assert.equal(quote.discountAmount, 2.50);
  assert.equal(quote.discountPercent, 10);
  assert.equal(quote.rush, 10);
  assert.equal(quote.total, 32.50);

  const unchanged = calculatePackageQuote({ tier: emb, service: 'embroidery', quantity: 2, discountPercent: 0 });
  assert.equal(unchanged.total, 25);
  assert.equal(Object.hasOwn(unchanged, 'discountAmount'), false);
});

test('server verifies promotional quotes from live settings rather than browser input', () => {
  const flow = fs.readFileSync('src/components/customer/StreamlinedOrderFlow.jsx', 'utf8');
  const server = fs.readFileSync('src/server/orders/handlers/post/createOrder.js', 'utf8');
  assert.match(flow, /getLiveStudioDiscountPercent\(livePromoSettings, selectedService\)/);
  assert.match(flow, /VIP studio saving/);
  assert.match(server, /getLiveStudioDiscountPercent\(liveSettings, primaryDbRow\.type\)/);
  assert.match(server, /discountPercent: promoPercent/);
  assert.match(server, /primaryDbRow\.discount_amount = quote\.discountAmount \|\| 0/);
  assert.match(server, /matchesMoney\(primaryDbRow\.price, quote\.total\)/);
});

test('direct order flow and server enforce canonical pricing rather than browser totals', () => {
  const flow = fs.readFileSync('src/components/customer/StreamlinedOrderFlow.jsx', 'utf8');
  const server = fs.readFileSync('src/server/orders/handlers/post/createOrder.js', 'utf8');
  const mobile = fs.readFileSync('src/components/mobile/BDigitizingMobileApp.jsx', 'utf8');
  assert.match(flow, /getServiceStartingPrice\(dynamicPricingTiers, 'embroidery'\)/);
  assert.doesNotMatch(flow, />\$10\.00<\/span>/);
  assert.match(flow, /source: isMonthlyMode \? 'monthly_design_bundle' : 'direct_order_desk'/);
  assert.match(flow, /package_id: isMonthlyMode \? null : currentTier.id/);
  assert.match(flow, /disabled=\{isSubmitting \|\| isUploading \|\| !hasValidLivePrice\}/);
  assert.doesNotMatch(flow, /URL\.createObjectURL\(file\)/);
  assert.match(server, /\.from\('pricing_tiers'\)/);
  assert.match(server, /calculatePackageQuote/);
  assert.match(server, /matchesMoney\(primaryDbRow\.price, quote\.total\)/);
  assert.match(mobile, /mobileStartingPrice\('embroidery'\)/);
});


test('descending patch volume tiers and 5"+ oversized surcharge calculate accurately', () => {
  const starter = active('pat-1', 'patches', 3.50, 1);
  const standard = active('pat-2', 'patches', 2.40, 2);
  const wholesale = active('pat-3', 'patches', 1.45, 3);
  const patchTiers = [starter, standard, wholesale];

  // 50-99 pcs = $3.50/pc (standard <= 4")
  const q50 = calculatePackageQuote({ tier: wholesale, tiers: patchTiers, service: 'patch', quantity: 50, patchWidth: 3.5, patchHeight: 3.5 });
  assert.equal(q50.unitPrice, 3.50);
  assert.equal(q50.subtotal, 175);
  assert.equal(q50.isOversized, false);

  // 100-249 pcs = $2.40/pc (standard <= 4")
  const q100 = calculatePackageQuote({ tier: starter, tiers: patchTiers, service: 'patch', quantity: 100, patchWidth: 4, patchHeight: 4 });
  assert.equal(q100.unitPrice, 2.40);
  assert.equal(q100.subtotal, 240);

  // 250+ pcs = $1.45/pc (standard <= 4")
  const q250 = calculatePackageQuote({ tier: starter, tiers: patchTiers, service: 'patch', quantity: 250, patchWidth: 4, patchHeight: 4 });
  assert.equal(q250.unitPrice, 1.45);
  assert.equal(q250.subtotal, 362.50);

  // Even if DB still carries old inverted prices, livePricing enforces descending brackets
  const invertedTiers = [active('pat-1', 'patches', 3.5, 1), active('pat-2', 'patches', 4.5, 2), active('pat-3', 'patches', 5.5, 3)];
  const qInverted = calculatePackageQuote({ tier: invertedTiers[2], tiers: invertedTiers, service: 'patch', quantity: 250, patchWidth: 4, patchHeight: 4 });
  assert.equal(qInverted.unitPrice, 1.45);

  // 5"+ oversized patch adds +40% surcharge on top of volume unit rate (5"x5" @ 100 pcs => 2.40 * 1.4 = $3.36/pc)
  const qOversized5 = calculatePackageQuote({ tier: standard, tiers: patchTiers, service: 'patch', quantity: 100, patchWidth: 5, patchHeight: 5 });
  assert.equal(qOversized5.isOversized, true);
  assert.equal(qOversized5.baseUnitPrice, 2.40);
  assert.equal(qOversized5.unitPrice, 3.36);
  assert.equal(qOversized5.subtotal, 336);

  // Invalid dimensions reject quote
  assert.equal(calculatePackageQuote({ tier: starter, tiers: patchTiers, service: 'patch', quantity: 50, patchWidth: 30, patchHeight: 4 }), null);

  // packageSizeUtils never defaults patch packages to 12" x 12"
  assert.equal(getPackageSizeInfo({ title: 'Starter Batch (50–99 Pcs)', service_type: 'patches' }, 'patch', 0).maxInches, 3.5);
  assert.equal(getPackageSizeInfo({ title: 'Wholesale Bulk (250+ Pcs)', service_type: 'patches' }, 'patches', 2).maxInches, 4.0);
  assert.doesNotMatch(getPackageSizeInfo({ title: 'Wholesale Bulk (250+ Pcs)', service_type: 'patches' }, 'patches', 2).limit, /12"/);
});

test('pricing-page, homepage and service selections route cleanly to /order with package pre-selection', () => {
  const pricingPage = fs.readFileSync('app/pricing/page.jsx', 'utf8');
  const servicesSection = fs.readFileSync('src/components/public/ServicesSection.jsx', 'utf8');
  const embPage = fs.readFileSync('src/components/public/EmbroideryDigitizingPage.jsx', 'utf8');
  const patchesPage = fs.readFileSync('src/components/public/CustomPatchesSection.jsx', 'utf8');
  const modal = fs.readFileSync('src/components/customer/OrderWizardModal.jsx', 'utf8');
  const store = fs.readFileSync('src/components/customer/StoreOrderModal.jsx', 'utf8');
  assert.match(pricingPage, /handleOrder\(pkg\.serviceType, pkg\.title, pkg\.price, pkg\.id, pkg\.tierKey\)/);
  assert.match(pricingPage, /getAvailableTiers\(dynamicPricingTiers, activeTab\)/);
  assert.match(pricingPage, /buildPackageOrderUrl/);
  assert.match(servicesSection, /buildPackageOrderUrl/);
  assert.match(embPage, /buildPackageOrderUrl/);
  assert.match(patchesPage, /buildPackageOrderUrl/);
  assert.equal(buildPackageOrderUrl({ service: 'patch', tier: 'premium', packageId: 'pat-3', source: 'pricing_page' }), '/order?service=patch&tier=premium&package=pat-3&source=pricing_page');
  assert.match(modal, /initialPackage=\{orderWizardInitialData\?\.selectedPackage \|\| orderWizardInitialData\?\.package_id/);
  assert.match(store, /const hasValidPrice = Number\.isFinite\(unitPrice\) && unitPrice > 0/);
  assert.doesNotMatch(store, /selectedStoreItem\.price \|\| '\$10\.00'/);
});

test('direct order URL remains an order page, not a forced mobile app redirect', () => {
  const next = fs.readFileSync('next.config.js', 'utf8');
  const orderRedirect = /source:\s*'\/order',\s*destination:\s*'\/\?app=true&tab=home'/;
  assert.doesNotMatch(next, orderRedirect);
  assert.match(next, /source:\s*'\/app'/);
  const page = fs.readFileSync('app/order/page.jsx', 'utf8');
  assert.match(page, /<StreamlinedOrderFlow initialService=\{service\}/);
});
