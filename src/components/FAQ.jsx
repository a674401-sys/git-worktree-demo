import React, { useState, useRef, useEffect } from 'react';
import { faqData } from '../data/faq';

const FAQItem = ({ question, answer, isOpen, onClick }) => {
    const contentRef = useRef(null);
    const [height, setHeight] = useState('0px');

    useEffect(() => {
        if (isOpen) {
            setHeight(`${contentRef.current.scrollHeight}px`);
        } else {
            setHeight('0px');
        }
    }, [isOpen]);

    return (
        <div className={`faq-item ${isOpen ? 'is-open' : ''}`}>
            <button className="faq-question" onClick={onClick} aria-expanded={isOpen}>
                <span className="faq-question-text">{question}</span>
                <span className="faq-icon">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="faq-icon-svg"
                    >
                        <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                </span>
            </button>
            <div 
                className="faq-answer-container"
                style={{ height }}
                ref={contentRef}
            >
                <div className="faq-answer">
                    {answer}
                </div>
            </div>
        </div>
    );
};

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const handleItemClick = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="faq-section" id="faq">
            <div className="container">
                <div className="faq-header text-center">
                    <h2 className="section-title">常見問題與解答</h2>
                    <p className="section-subtitle">這裡解答您對 SalesPilot 的所有疑問，幫助您更了解我們的產品。</p>
                </div>
                <div className="faq-list">
                    {faqData.map((item, index) => (
                        <FAQItem
                            key={index}
                            question={item.question}
                            answer={item.answer}
                            isOpen={openIndex === index}
                            onClick={() => handleItemClick(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
