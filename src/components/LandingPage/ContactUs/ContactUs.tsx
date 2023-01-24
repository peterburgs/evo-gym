/* eslint-disable @next/next/no-img-element */
import { useFormik } from "formik";
import { motion } from "framer-motion";
import React from "react";
import { toast } from "react-toastify";
import { ESection } from "../../../typing/enum/eSections";
import { contactFormValidationSchema } from "../../../utils/validation/contactFormValidationSchema";
import { HeadingText } from "../../Text/HeadingText";

interface IContactUsProps {
  setSelectedSection: (section: ESection) => void;
}

export const ContactUs: React.FC<IContactUsProps> = ({
  setSelectedSection,
}) => {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phoneNumber: "",
      message: "",
    },
    validationSchema: contactFormValidationSchema,
    onSubmit: async (value) => {
      toast("🦄 Thank you! We'll contact you soon");
    },
  });

  return (
    <section id={ESection.CONTACT_US} className="mx-auto w-5/6 pt-24 pb-32">
      <motion.div
        onViewportEnter={() => setSelectedSection(ESection.CONTACT_US)}
      >
        {/* HEADER */}
        <motion.div
          className="md:w-3/5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          variants={{
            hidden: { opacity: 0, x: -50 },
            visible: { opacity: 1, x: 0 },
          }}
        >
          <HeadingText>
            <span className="text-primary-500">JOIN NOW</span> TO GET IN SHAPE
          </HeadingText>
          <p className="my-5">
            Congue adipiscing risus commodo placerat. Tellus et in feugiat nisl
            sapien vel rhoncus. Placerat at in enim pellentesque. Nulla
            adipiscing leo egestas nisi elit risus sit. Nunc cursus sagittis.
          </p>
        </motion.div>

        {/* FORM AND IMAGE */}
        <div className="mt-10 justify-between gap-8 md:flex">
          <motion.div
            className="mt-10 basis-3/5 md:mt-0"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <form
              target="_blank"
              onSubmit={formik.handleSubmit}
              action="https://formsubmit.co/e8a5bdfa807605332f809e5656e27c6e"
              method="POST"
            >
              <div className={"mb-5"}>
                <label htmlFor="name" className="cursor-pointer">
                  Your Name:
                </label>
                <input
                  id={"name"}
                  name={"name"}
                  className={`${
                    formik.errors.name ? "border-red-500 border-2" : ""
                  } w-full rounded-lg bg-primary-100 px-5 py-3 outline-none placeholder:text-stone-400`}
                  placeholder="Peter Burgs..."
                  onChange={formik.handleChange}
                  value={formik.values.name}
                />
                {formik.errors.name && (
                  <p className="text-red-500">{formik.errors.name}</p>
                )}
              </div>

              <div className="mb-5">
                <label htmlFor="email" className="cursor-pointer">
                  Your Email:
                </label>
                <input
                  id={"email"}
                  name={"email"}
                  className={`${
                    formik.errors.email ? "border-red-500 border-2" : ""
                  } w-full rounded-lg bg-primary-100 px-5 py-3 outline-none placeholder:text-stone-400`}
                  placeholder="your@email.com"
                  onChange={formik.handleChange}
                  value={formik.values.email}
                />
                {formik.errors.email && (
                  <p className="text-red-500">{formik.errors.email}</p>
                )}
              </div>

              <div className="mb-5">
                <label htmlFor="phoneNumber" className="cursor-pointer">
                  Phone Number:
                </label>
                <input
                  id={"phoneNumber"}
                  name={"phoneNumber"}
                  className={`${
                    formik.errors.phoneNumber ? "border-red-500 border-2" : ""
                  } w-full rounded-lg bg-primary-100 px-5 py-3 outline-none placeholder:text-stone-400`}
                  placeholder="096xxxxxxx"
                  onChange={formik.handleChange}
                  value={formik.values.phoneNumber}
                />
                {formik.errors.phoneNumber && (
                  <p className="text-red-500">{formik.errors.phoneNumber}</p>
                )}
              </div>

              <div className="mb-5">
                <label htmlFor="email" className="cursor-pointer">
                  Leave Us a Message:
                </label>
                <textarea
                  id={"message"}
                  name={"message"}
                  className={
                    "w-full rounded-lg bg-primary-100 px-5 py-3 outline-none placeholder:text-stone-400"
                  }
                  placeholder="Say anything, we would help you!"
                  rows={3}
                  cols={50}
                  onChange={formik.handleChange}
                  value={formik.values.message}
                />
              </div>

              <button
                type="submit"
                className="mt-5 rounded-lg bg-secondary-500 px-20 py-3 transition duration-500 hover:bg-yellow-500 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!formik.dirty || !formik.isValid}
              >
                SUBMIT
              </button>
            </form>
          </motion.div>

          <motion.div
            className="relative mt-16 basis-2/5 md:mt-0"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <div className="w-full before:absolute before:-bottom-20 before:-right-10 before:z-[-1] md:before:content-evolvetext">
              <img
                className="w-full"
                alt="contact-us-page-graphic"
                src={"/ContactUsPageGraphic.png"}
              />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
