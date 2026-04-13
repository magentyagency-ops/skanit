'use client';
import { useState, useRef, useEffect } from 'react';

interface AccordionItemProps {
    question: string;
    answer: string;
    isOpen: boolean;
    onToggle: () => void;
}

function AccordionItem({ question, answer, isOpen, onToggle }: AccordionItemProps) {
    const contentRef = useRef<HTMLDivElement>(null);
    const [height, setHeight] = useState(0);

    useEffect(() => {
        if (contentRef.current) {
            setHeight(contentRef.current.scrollHeight);
        }
    }, [isOpen]);

    return (
        <div
            style={{
                borderBottom: '1px solid var(--border-primary)',
                overflow: 'hidden',
            }}
        >
            <button
                onClick={onToggle}
                aria-expanded={isOpen}
                style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '20px 0',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.05rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    textAlign: 'left',
                    gap: 16,
                }}
            >
                <span>{question}</span>
                <span
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 28,
                        height: 28,
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--bg-secondary)',
                        flexShrink: 0,
                        transition: 'transform 0.3s var(--ease-out)',
                        transform: isOpen ? 'rotate(45deg)' : 'rotate(0)',
                        fontSize: 18,
                        color: 'var(--text-secondary)',
                    }}
                >
                    +
                </span>
            </button>
            <div
                className="accordion-content"
                style={{
                    maxHeight: isOpen ? height + 20 : 0,
                    opacity: isOpen ? 1 : 0,
                }}
            >
                <div ref={contentRef} style={{ paddingBottom: 20 }}>
                    <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--text-secondary)' }}>
                        {answer}
                    </p>
                </div>
            </div>
        </div>
    );
}

interface AccordionProps {
    items: { id: string; question: string; answer: string }[];
}

export function Accordion({ items }: AccordionProps) {
    const [openId, setOpenId] = useState<string | null>(null);

    return (
        <div>
            {items.map((item) => (
                <AccordionItem
                    key={item.id}
                    question={item.question}
                    answer={item.answer}
                    isOpen={openId === item.id}
                    onToggle={() => setOpenId(openId === item.id ? null : item.id)}
                />
            ))}
        </div>
    );
}
