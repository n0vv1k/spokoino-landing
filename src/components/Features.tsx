import {
    ShieldCheck,
    HeartHandshake,
    Brain,
    CalendarCheck,
  } from "lucide-react";
  
  const features = [
    {
      title: "Подбор психолога",
      text: "Мы помогаем найти специалиста под ваш запрос, темп и формат общения.",
      icon: HeartHandshake,
    },
    {
      title: "Отслеживание состояния",
      text: "Фиксируйте эмоции, замечайте закономерности и лучше понимайте себя.",
      icon: Brain,
    },
    {
      title: "Гибкий формат",
      text: "Онлайн-сессии, короткие практики и поддержка в удобное для вас время.",
      icon: CalendarCheck,
    },
    {
      title: "Конфиденциальность",
      text: "Все данные и разговоры остаются приватными и защищёнными.",
      icon: ShieldCheck,
    },
  ];
  
  export default function Features() {
    return (
      <section id="advantages" className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-green-700">Преимущества</p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Всё, что нужно для бережной психологической поддержки
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Мы делаем путь к эмоциональной устойчивости понятным, спокойным и удобным.
            </p>
          </div>
  
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {features.map((item) => {
              const Icon = item.icon;
  
              return (
                <div
                  key={item.title}
                  className="rounded-[28px] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                    <Icon size={26} />
                  </div>
  
                  <h3 className="mt-5 text-xl font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-7 text-gray-600">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }