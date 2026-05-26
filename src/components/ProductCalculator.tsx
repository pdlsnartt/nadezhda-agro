import { AnimatePresence, motion } from "framer-motion";
import { Calculator, Info, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useLanguage } from "../context/LanguageProvider";
import { deliveryRates, type DeliveryType, productPrices } from "../data/pricing";

const productNameKeys: Record<string, keyof typeof import("../i18n/translations").translations.ru.calculator.products> = {
  grain: "grain",
  legumes: "legumes",
  oilseeds: "oilseeds",
  "sugar-beet": "sugarBeet",
  milk: "milk",
  "agro-raw": "agroRaw",
};

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(value);

export default function ProductCalculator() {
  const { t } = useLanguage();
  const [productId, setProductId] = useState(productPrices[0].id);
  const [volume, setVolume] = useState(10);
  const [unit, setUnit] = useState<"kg" | "ton" | "liter">("ton");
  const [delivery, setDelivery] = useState<DeliveryType>("pickup");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const selectedProduct = productPrices.find((product) => product.id === productId) ?? productPrices[0];
  const availableUnits = selectedProduct.unit === "liter" ? ["liter"] : ["ton", "kg"];

  const result = useMemo(() => {
    const normalizedVolume = unit === "kg" ? volume / 1000 : volume;
    const base = normalizedVolume * selectedProduct.price;
    const deliveryRate = deliveryRates[delivery];
    return {
      base,
      total: base * deliveryRate.coefficient + deliveryRate.fixed,
      deliveryCost: base * (deliveryRate.coefficient - 1) + deliveryRate.fixed,
    };
  }, [delivery, selectedProduct.price, unit, volume]);

  const onProductChange = (nextId: string) => {
    const nextProduct = productPrices.find((product) => product.id === nextId) ?? productPrices[0];
    setProductId(nextId);
    setUnit(nextProduct.unit === "liter" ? "liter" : "ton");
  };

  const productLabel = (id: string) => t.calculator.products[productNameKeys[id]];

  return (
    <>
      <div className="grid overflow-hidden rounded-[8px] bg-surface shadow-theme lg:grid-cols-[1fr_0.85fr]">
        <div className="p-6 md:p-8">
          <div className="flex items-center gap-3 text-brand-readable">
            <Calculator size={24} />
            <p className="text-sm font-bold uppercase tracking-[0.18em]">{t.calculator.eyebrow}</p>
          </div>
          <h3 className="text-primary mt-4 text-2xl font-extrabold md:text-3xl">{t.calculator.title}</h3>
          <p className="text-muted mt-4 leading-7">{t.calculator.description}</p>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-primary text-sm font-bold">{t.calculator.productType}</span>
              <select
                data-testid="product-select"
                value={productId}
                onChange={(event) => onProductChange(event.target.value)}
                className="control-field h-12 rounded-[8px] px-4 font-medium transition"
              >
                {productPrices.map((product) => (
                  <option key={product.id} value={product.id}>
                    {productLabel(product.id)}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-2">
              <span className="text-primary text-sm font-bold">{t.calculator.unit}</span>
              <select
                data-testid="unit-select"
                value={unit}
                onChange={(event) => setUnit(event.target.value as "kg" | "ton" | "liter")}
                className="control-field h-12 rounded-[8px] px-4 font-medium transition"
              >
                {availableUnits.map((unitValue) => (
                  <option key={unitValue} value={unitValue}>
                    {t.calculator.units[unitValue as keyof typeof t.calculator.units]}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-2">
              <span className="text-primary text-sm font-bold">{t.calculator.volume}</span>
              <input
                data-testid="volume-input"
                min="1"
                type="number"
                value={volume}
                onChange={(event) => setVolume(Math.max(1, Number(event.target.value)))}
                className="control-field h-12 rounded-[8px] px-4 font-medium transition"
              />
            </label>

            <label className="grid gap-2">
              <span className="text-primary text-sm font-bold">{t.calculator.delivery}</span>
              <select
                data-testid="delivery-select"
                value={delivery}
                onChange={(event) => setDelivery(event.target.value as DeliveryType)}
                className="control-field h-12 rounded-[8px] px-4 font-medium transition"
              >
                {Object.keys(deliveryRates).map((id) => (
                  <option key={id} value={id}>
                    {t.calculator.deliveries[id as DeliveryType]}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="grain-field on-dark flex min-h-[360px] flex-col justify-end p-6 md:p-8">
          <div className="relative z-10 rounded-[8px] bg-white/12 p-6 backdrop-blur-md">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">
              {t.calculator.total}
            </p>
            <p className="mt-4 text-4xl font-extrabold md:text-5xl">{formatCurrency(result.total)}</p>
            <div className="mt-6 grid gap-3 text-sm text-white/78">
              <p>
                {t.calculator.base}: {formatCurrency(result.base)}
              </p>
              <p>
                {t.calculator.logistics}: {formatCurrency(result.deliveryCost)}
              </p>
              <p>
                {t.calculator.unitPrice}: {formatCurrency(selectedProduct.price)}
              </p>
            </div>
            <div className="mt-6 flex gap-3 rounded-[8px] bg-black/22 p-4 text-sm leading-6 text-white/82">
              <Info className="mt-1 shrink-0" size={18} />
              <span>{t.calculator.disclaimer}</span>
            </div>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="mt-5 rounded-full bg-white px-5 py-3 font-bold text-[#102f1d] transition hover:bg-[var(--color-accent)]"
            >
              {t.calculator.details}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="modal-backdrop fixed inset-0 z-[70] grid place-items-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              className="w-full max-w-lg rounded-[8px] bg-surface p-6 shadow-theme"
              initial={{ scale: 0.96, y: 18 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 18 }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-accent-strong)]">
                    {t.calculator.total}
                  </p>
                  <h3 className="text-primary mt-2 text-2xl font-extrabold">{t.calculator.modalTitle}</h3>
                </div>
                <button
                  type="button"
                  aria-label={t.calculator.modalClose}
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-full border border-soft p-2 text-primary transition hover:bg-[var(--color-brand-soft)]"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="text-muted mt-5 grid gap-3 leading-7">
                <p>{t.calculator.modalText}</p>
                <p>
                  {productLabel(productId)} · {volume} {t.calculator.units[unit]} · {t.calculator.deliveries[delivery]}
                </p>
                <p className="text-primary text-3xl font-extrabold">{formatCurrency(result.total)}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
