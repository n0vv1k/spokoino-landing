"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const questions = [
  {
    question: "Это конфиденциально?",
    answer:
      "Да, вся информация о пользователях, сессиях и личных данных остаётся приватной и защищённой.",
  },
  {
    question: "Можно ли выбрать специалиста самостоятельно?",
    answer:
      "Да, вы можете выбрать психолога сами или воспользоваться подбором по вашему запросу и предпочтениям.",
  },
  {
    question: "Нужно ли оформлять подписку сразу?",
    answer:
      "Нет, сначала можно ознакомиться с платформой, понять формат работы и только потом выбрать подходящий тариф.",
  },
  {
    question: "Можно ли сменить специалиста?",
    answer:
      "Да, если вы поймёте, что хотите попробовать другой формат общения, можно выбрать другого специалиста.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="text-sm font-medium text-green-700">FAQ</p>
          <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
            Частые вопросы
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Всё, что важно знать перед началом.
          </p>
        </div>

        <div className="mt-12 space-y-4">
          {questions.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className="rounded-[24px] bg-white p-2 shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  className="flex w-full items-center justify-between gap-4 rounded-[20px] px-4 py-4 text-left md:px-6"
                >
                  <span className="text-lg font-semibold text-gray-900">
                    {item.question}
                  </span>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 md:px-6 md:pb-6">
                    <p className="max-w-3xl leading-7 text-gray-600">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}