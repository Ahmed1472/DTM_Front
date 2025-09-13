import FaqAccordion from './FaqAccordion';

const Faq = () => {
  //  All Faqs and  answers.
  const Faqs = [
    {
      faqNumber: '01',
      title: 'What do I need to bring to my medical appointment?',
      text: 'We provide all the necessary medical forms in advance, ensuring a smooth and hassle-free process for you.',
      active: false,
    },
    {
      faqNumber: '02',
      title: 'Where can I get a medical?',
      text: 'We have over 50 clinics across the UK. Please select your nearest clinic and the date you would like your medical. Alternatively you can request a medical in the comfort of your own home.',
      active: false,
    },
  ];

  return (
    <div className='w-full mx-auto'>
      <div
        // data-aos='fade-up'
        // data-aos-duration='1000'
      >
        {Faqs.map((faq, index) => (
          <FaqAccordion
            key={index}
            title={faq.title}
            faqNumber={faq.faqNumber}
            id={`faqs-${index}`}
            active={faq.active}
          >
            {faq.text}
          </FaqAccordion>
        ))}
      </div>
    </div>
  );
};

export default Faq;
