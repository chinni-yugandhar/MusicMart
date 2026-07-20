import React from 'react';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';

const FAQ = () => {
  const faqs = [
    {
      id: "faq1",
      question: "Are your instruments genuine and under warranty?",
      answer: "Yes, all products sold on MusicMart are 100% genuine, sourced directly from manufacturers or certified distributors. Every brand-new instrument comes with a full original manufacturer warranty (usually 1-3 years depending on the brand)."
    },
    {
      id: "faq2",
      question: "How long does shipping take and is it safe?",
      answer: "We process and pack instruments within 1-2 business days. Shipping usually takes 3-7 business days depending on your location. Every instrument is shipped in robust, double-walled boxes with high-impact foam padding, and shipments are fully insured."
    },
    {
      id: "faq3",
      question: "Can I return an instrument if I do not like it?",
      answer: "Absolutely. We offer a 14-day return policy. If you are not fully satisfied, you can return the instrument in its original packaging and condition for a full refund (excluding return shipping fees). Please check our Terms & Conditions for full details."
    },
    {
      id: "faq4",
      question: "Do you set up guitars before shipping?",
      answer: "Yes, our certified luthiers perform an inspection and set up the playability (checking truss rod, action, intonation, and string height) for all mid-to-high-end acoustic and electric guitars before shipping."
    },
    {
      id: "faq5",
      question: "Can I track my order delivery?",
      answer: "Yes. Once your order has shipped, you will receive a tracking link via email. You can also monitor your order history directly from your Customer Profile under 'My Orders'."
    }
  ];

  return (
    <div>
      <Breadcrumb items={[{ label: 'FAQs', link: '/faq' }]} />
      
      <div className="container py-5">
        <div className="text-center mb-5 fade-in">
          <h2 className="display-6 fw-extrabold text-gradient" style={{ fontFamily: 'var(--font-heading)' }}>Frequently Asked Questions</h2>
          <p className="text-muted">Find answers to common questions about shipping, warranties, and setups.</p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card-premium p-3" id="faqAccordion">
              {faqs.map((faq, index) => (
                <div className="accordion-item border-bottom py-2" key={faq.id}>
                  <h2 className="accordion-header" id={`heading-${faq.id}`}>
                    <button 
                      className={`accordion-button fw-bold text-white bg-transparent border-0 shadow-none ${index === 0 ? '' : 'collapsed'}`} 
                      type="button" 
                      data-bs-toggle="collapse" 
                      data-bs-target={`#collapse-${faq.id}`} 
                      aria-expanded={index === 0 ? "true" : "false"} 
                      aria-controls={`collapse-${faq.id}`}
                    >
                      {faq.question}
                    </button>
                  </h2>
                  <div 
                    id={`collapse-${faq.id}`} 
                    className={`accordion-collapse collapse ${index === 0 ? 'show' : ''}`} 
                    aria-labelledby={`heading-${faq.id}`} 
                    data-bs-parent="#faqAccordion"
                  >
                    <div className="accordion-body text-muted leading-relaxed pt-1">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
