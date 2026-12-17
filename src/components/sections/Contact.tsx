import React, { lazy, Suspense, useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { SectionWrapper } from "../../hoc";
import { slideIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import { ui, useLang } from "../../i18n/lang";
import { useInView } from "../../utils/useInView";

const EarthCanvas = lazy(() => import("../canvas/Earth"));

const EarthStage = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const loadCanvas = useInView(stageRef, "300px 0px");

  return (
    <div ref={stageRef} className="h-full w-full">
      {loadCanvas && (
        <Suspense fallback={null}>
          <EarthCanvas />
        </Suspense>
      )}
    </div>
  );
};

const INITIAL_STATE = Object.fromEntries(
  Object.keys(config.contact.form).map((input) => [input, ""])
);

const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  accessToken: import.meta.env.VITE_EMAILJS_ACCESS_TOKEN,
};
/** Without the EmailJS keys (.env / hosting settings), the form opens the visitor's mail app instead. */
const emailjsReady = Boolean(
  emailjsConfig.serviceId &&
    emailjsConfig.templateId &&
    emailjsConfig.accessToken
);

type TStatus = { kind: "idle" | "success" | "error"; text: string };

const Contact = () => {
  const formRef = useRef<React.LegacyRef<HTMLFormElement> | undefined>();
  const [form, setForm] = useState(INITIAL_STATE);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<TStatus>({ kind: "idle", text: "" });
  const { t } = useLang();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | undefined
  ) => {
    if (e === undefined) return;
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement> | undefined) => {
    if (e === undefined) return;
    e.preventDefault();

    if (!emailjsReady) {
      const subject = encodeURIComponent(
        `${t(ui.contactSubject)} — ${form.name}`
      );
      const body = encodeURIComponent(
        `${form.message}\n\n${form.name} — ${form.email}`
      );
      window.location.href = `mailto:${config.html.email}?subject=${subject}&body=${body}`;
      return;
    }

    setLoading(true);
    setStatus({ kind: "idle", text: "" });

    emailjs
      .send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          form_name: form.name,
          to_name: config.html.fullName,
          from_email: form.email,
          to_email: config.html.email,
          message: form.message,
        },
        emailjsConfig.accessToken
      )
      .then(
        () => {
          setLoading(false);
          setStatus({
            kind: "success",
            text: t(ui.sendSuccess),
          });
          setForm(INITIAL_STATE);
        },
        (error) => {
          setLoading(false);
          console.error(error);
          setStatus({
            kind: "error",
            text: `${t(ui.sendError)} ${config.html.email}.`,
          });
        }
      );
  };

  return (
    <div
      className={`flex flex-col-reverse gap-10 overflow-hidden xl:mt-12 xl:flex-row`}
    >
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="bg-black-100 flex-[0.75] rounded-2xl p-8"
      >
        <Header useMotion={false} {...config.contact} />

        <form
          // @ts-expect-error
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-12 flex flex-col gap-8"
        >
          {Object.keys(config.contact.form).map((input) => {
            const { span, placeholder } =
              config.contact.form[input as keyof typeof config.contact.form];
            const Component = input === "message" ? "textarea" : "input";

            return (
              <label key={input} className="flex flex-col">
                <span className="mb-4 font-medium text-white">{t(span)}</span>
                <Component
                  type={input === "email" ? "email" : "text"}
                  name={input}
                  value={form[`${input}`]}
                  onChange={handleChange}
                  placeholder={t(placeholder)}
                  required
                  className="bg-tertiary placeholder:text-secondary rounded-lg border-none px-6 py-4 font-medium text-white outline-none"
                  {...(input === "message" && { rows: 7 })}
                />
              </label>
            );
          })}
          <button
            type="submit"
            disabled={loading}
            className="bg-tertiary shadow-primary w-fit rounded-xl px-8 py-3 font-bold text-white shadow-md outline-none hover:bg-[#1d1836] focus-visible:ring-2 focus-visible:ring-[#915EFF] disabled:opacity-60"
          >
            {t(loading ? ui.sending : ui.send)}
          </button>
          <p
            role="status"
            className={`-mt-4 text-[14px] ${
              status.kind === "error" ? "text-red-300" : "text-[#dfd9ff]"
            }`}
          >
            {status.text}
          </p>
        </form>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="h-[350px] md:h-[550px] xl:h-auto xl:flex-1"
      >
        <EarthStage />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
