'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { boqLine, indianTax, ipc, rupees } from '@/lib/money';

/** A figure that rolls to its new value. */
function Num({ value, sign = '' }: { value: number; sign?: string }) {
  const calm = useReducedMotion();
  const mv = useSpring(value, { stiffness: 140, damping: 22 });
  useEffect(() => {
    if (calm) mv.jump(value);
    else mv.set(value);
  }, [value, calm, mv]);
  const text = useTransform(mv, (v) => sign + rupees(Math.round(v * 100) / 100));
  return <motion.span>{text}</motion.span>;
}

function Field({ id, label, value, onChange, step = 1, suffix }: { id: string; label: string; value: number; onChange: (n: number) => void; step?: number; suffix?: string }) {
  return (
    <label className="field" htmlFor={id}>
      <span>{label}</span>
      <span className="field-box">
        <input id={id} type="number" inputMode="decimal" min={0} step={step} value={Number.isFinite(value) ? value : ''} onChange={(e) => onChange(e.target.value === '' ? 0 : Number(e.target.value))} />
        {suffix && <em>{suffix}</em>}
      </span>
    </label>
  );
}

function Row({ label, value, sign, strong }: { label: string; value: number; sign?: string; strong?: boolean }) {
  return (
    <div className={`res-row ${strong ? 'strong' : ''}`}>
      <span>{label}</span>
      <b>
        <Num value={value} sign={sign} />
      </b>
    </div>
  );
}

function IpcCalc() {
  const [gross, setGross] = useState(100000);
  const [ret, setRet] = useState(5);
  const [gst, setGst] = useState(18);
  const r = ipc(gross, ret, gst);
  return (
    <div className="calc">
      <div className="calc-in">
        <Field id="ipc-gross" label="Work done this period" value={gross} onChange={setGross} step={1000} suffix="₹" />
        <Field id="ipc-ret" label="Retention" value={ret} onChange={setRet} step={0.5} suffix="%" />
        <Field id="ipc-gst" label="GST rate" value={gst} onChange={setGst} suffix="%" />
      </div>
      <div className="calc-out">
        <Row label="Work done" value={gross} />
        <Row label={`Retention held (${ret}%)`} value={r.retentionAmount} sign="− " />
        <Row label="Taxable after retention" value={r.taxable} />
        <Row label={`GST (${gst}%)`} value={r.gstAmount} sign="+ " />
        <Row label="Net payable" value={r.netPayable} strong />
      </div>
    </div>
  );
}

function TaxCalc() {
  const [taxable, setTaxable] = useState(250000);
  const [gst, setGst] = useState(18);
  const [tds, setTds] = useState(2);
  const [inter, setInter] = useState(false);
  const t = indianTax(taxable, gst, inter, tds);
  return (
    <div className="calc">
      <div className="calc-in">
        <Field id="tax-amt" label="Taxable amount" value={taxable} onChange={setTaxable} step={1000} suffix="₹" />
        <Field id="tax-gst" label="GST rate" value={gst} onChange={setGst} suffix="%" />
        <Field id="tax-tds" label="TDS rate" value={tds} onChange={setTds} step={0.5} suffix="%" />
        <div className="switch" role="radiogroup" aria-label="Supply type">
          <button type="button" role="radio" id="tax-intra" aria-checked={!inter} onClick={() => setInter(false)}>
            {!inter && <motion.span layoutId="supply-pill" className="pill" />}
            <span>Within the state</span>
          </button>
          <button type="button" role="radio" id="tax-inter" aria-checked={inter} onClick={() => setInter(true)}>
            {inter && <motion.span layoutId="supply-pill" className="pill" />}
            <span>Interstate</span>
          </button>
        </div>
      </div>
      <div className="calc-out">
        <Row label="Taxable" value={t.taxable} />
        <AnimatePresence initial={false} mode="popLayout">
          {inter ? (
            <motion.div key="igst" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
              <Row label={`IGST (${gst}%)`} value={t.igst} sign="+ " />
            </motion.div>
          ) : (
            <motion.div key="cgst" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
              <Row label={`CGST (${t.half}%)`} value={t.cgst} sign="+ " />
              <Row label={`SGST (${t.half}%)`} value={t.sgst} sign="+ " />
            </motion.div>
          )}
        </AnimatePresence>
        <Row label="Invoice total" value={t.grossWithGst} />
        <Row label={`TDS on taxable (${tds}%)`} value={t.tds} sign="− " />
        <Row label="Net payable" value={t.netPayable} strong />
      </div>
    </div>
  );
}

function BoqCalc() {
  const [qty, setQty] = useState(320);
  const [rate, setRate] = useState(6850);
  const [gst, setGst] = useState(18);
  const r = boqLine(qty, rate, gst);
  return (
    <div className="calc">
      <div className="calc-in">
        <p className="calc-item">M25 concrete in columns, per m³</p>
        <Field id="boq-qty" label="Quantity" value={qty} onChange={setQty} suffix="m³" />
        <Field id="boq-rate" label="Unit rate" value={rate} onChange={setRate} step={50} suffix="₹" />
        <Field id="boq-gst" label="GST rate" value={gst} onChange={setGst} suffix="%" />
      </div>
      <div className="calc-out">
        <Row label="Amount (quantity × rate)" value={r.base} />
        <Row label={`GST (${gst}%)`} value={r.gstAmount} sign="+ " />
        <Row label="Line total" value={r.totalAmount} strong />
      </div>
    </div>
  );
}

const tabs = [
  { id: 'ipc', label: 'Subcontract IPC', note: 'Retention first, then GST on what is left.', el: <IpcCalc /> },
  { id: 'tax', label: 'GST & TDS split', note: 'CGST + SGST within the state, IGST across states, TDS on the taxable value.', el: <TaxCalc /> },
  { id: 'boq', label: 'BOQ line', note: 'Quantity × rate, plus GST, for every line of the BOQ.', el: <BoqCalc /> },
];

export default function Calculators() {
  const [tab, setTab] = useState(0);
  return (
    <div className="calcs">
      <div className="dept-tabs" role="tablist" aria-label="Calculators">
        {tabs.map((t, i) => (
          <button key={t.id} id={`calc-tab-${t.id}`} type="button" role="tab" aria-selected={i === tab} onClick={() => setTab(i)}>
            {i === tab && <motion.span layoutId="calc-pill" className="pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
            <span>{t.label}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={tabs[tab].id} role="tabpanel" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
          <p className="calc-note">{tabs[tab].note}</p>
          {tabs[tab].el}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
