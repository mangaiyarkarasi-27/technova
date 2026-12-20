
import { useState } from 'react'

import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  CheckCircle2
} from 'lucide-react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    enquiry: 'Laptop Purchase',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }))

    setSubmitted(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section
      id="contact"
      className="section section-white"
    >
      <div className="container">

        {/* SECTION HEADER */}

        <div className="max-w-[650px] mb-14">

          <span className="section-label">
            GET IN TOUCH
          </span>

          <h2 className="section-title">
            Let's find the
            <span className="text-[#86868b]">
              {' '}right solution.
            </span>
          </h2>

          <p className="section-description">
            Looking for a new laptop or need technical
            assistance? Tell us what you need.
            We're here to help.
          </p>

        </div>

        {/* CONTACT LAYOUT */}

        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-14">

          {/* LEFT INFORMATION */}

          <div className="bg-[#f5f5f7] rounded-2xl p-7 sm:p-9">

            <p className="text-[11px] font-bold tracking-[2px] text-[#86868b] uppercase">
              CONTACT TECHNOVA
            </p>

            <h3 className="mt-5 text-2xl sm:text-3xl font-bold text-[#171717]">
              We're ready to assist.
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#6e6e73]">
              Whether you're exploring laptop options or
              looking for a repair solution, share your
              requirements with us.
            </p>

            {/* CONTACT OPTIONS */}

            <div className="mt-10 flex flex-col gap-7">

              <div className="flex items-start gap-4">

                <div className="w-11 h-11 shrink-0 rounded-xl bg-white flex items-center justify-center">
                  <Mail size={19} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#171717]">
                    Email Enquiries
                  </p>

                  <p className="mt-1 text-xs leading-6 text-[#86868b]">
                    For product and service enquiries.
                  </p>
                </div>

              </div>

              <div className="flex items-start gap-4">

                <div className="w-11 h-11 shrink-0 rounded-xl bg-white flex items-center justify-center">
                  <MessageCircle size={19} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#171717]">
                    Personal Assistance
                  </p>

                  <p className="mt-1 text-xs leading-6 text-[#86868b]">
                    Get help choosing the right technology.
                  </p>
                </div>

              </div>

              <div className="flex items-start gap-4">

                <div className="w-11 h-11 shrink-0 rounded-xl bg-white flex items-center justify-center">
                  <MapPin size={19} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#171717]">
                    Visit TECHNOVA
                  </p>

                  <p className="mt-1 text-xs leading-6 text-[#86868b]">
                    Contact us for store location and availability.
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* ENQUIRY FORM */}

          <div className="border border-[#e5e5e7] rounded-2xl p-6 sm:p-9">

            <div className="mb-8">

              <h3 className="text-2xl font-bold text-[#171717]">
                Send an enquiry
              </h3>

              <p className="mt-2 text-sm text-[#86868b]">
                Fill in your details and tell us how we can help.
              </p>

            </div>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5"
            >

              {/* NAME AND EMAIL */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#444448] mb-2"
                  >
                    Full Name *
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    autoComplete="name"
                    className="w-full h-12 px-4 rounded-lg border border-[#e5e5e7] bg-[#fafafa] text-sm outline-none focus:border-[#171717] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#444448] mb-2"
                  >
                    Email Address *
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    autoComplete="email"
                    className="w-full h-12 px-4 rounded-lg border border-[#e5e5e7] bg-[#fafafa] text-sm outline-none focus:border-[#171717] transition-colors"
                  />
                </div>

              </div>

              {/* PHONE */}

              <div>

                <label
                  htmlFor="contact-phone"
                  className="block text-xs font-semibold text-[#444448] mb-2"
                >
                  Phone Number
                </label>

                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  autoComplete="tel"
                  className="w-full h-12 px-4 rounded-lg border border-[#e5e5e7] bg-[#fafafa] text-sm outline-none focus:border-[#171717] transition-colors"
                />

              </div>

              {/* ENQUIRY TYPE */}

              <div>

                <label
                  htmlFor="contact-enquiry"
                  className="block text-xs font-semibold text-[#444448] mb-2"
                >
                  Enquiry Type *
                </label>

                <select
                  id="contact-enquiry"
                  name="enquiry"
                  value={formData.enquiry}
                  onChange={handleChange}
                  required
                  className="w-full h-12 px-4 rounded-lg border border-[#e5e5e7] bg-[#fafafa] text-sm outline-none focus:border-[#171717] transition-colors"
                >
                  <option value="Laptop Purchase">
                    Laptop Purchase
                  </option>

                  <option value="Laptop Repair">
                    Laptop Repair
                  </option>

                  <option value="Hardware Upgrade">
                    Hardware Upgrade
                  </option>

                  <option value="Software Support">
                    Software Support
                  </option>

                  <option value="Other Enquiry">
                    Other Enquiry
                  </option>

                </select>

              </div>

              {/* MESSAGE */}

              <div>

                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#444448] mb-2"
                >
                  Your Message *
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us what you're looking for..."
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-[#e5e5e7] bg-[#fafafa] text-sm outline-none resize-y focus:border-[#171717] transition-colors"
                />

              </div>

              {/* SUBMIT */}

              <button
                type="submit"
                className="btn btn-primary w-full sm:w-fit"
              >
                Submit Enquiry
                <ArrowUpRight size={17} />
              </button>

              {/* LOCAL DEMO CONFIRMATION */}

              {submitted && (
                <div
                  role="status"
                  className="flex items-start gap-3 p-4 rounded-xl bg-[#f0f7f0] border border-[#d6ead6]"
                >
                  <CheckCircle2
                    size={20}
                    className="text-green-700 shrink-0"
                  />

                  <div>
                    <p className="text-sm font-semibold text-green-800">
                      Form validation successful!
                    </p>

                    <p className="mt-1 text-xs leading-5 text-green-700">
                      This is a frontend-only demo. Your enquiry
                      has not been sent or stored. A backend or
                      email integration is needed to receive it.
                    </p>
                  </div>

                </div>
              )}

            </form>

          </div>

        </div>

      </div>
    </section>
  )
}

export default Contact
