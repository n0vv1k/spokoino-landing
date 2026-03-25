const steps = [
    {
      number: "01",
      title: "Оставьте заявку",
      text: "Расскажите коротко о своём запросе, состоянии и формате, который вам удобен.",
    },
    {
      number: "02",
      title: "Получите подбор специалиста",
      text: "Мы предложим подходящих психологов и поможем выбрать комфортный вариант.",
    },
    {
      number: "03",
      title: "Начните путь к устойчивости",
      text: "Записывайтесь на сессии, отслеживайте прогресс и двигайтесь в своём темпе.",
    },
  ];
  
  export default function HowItWorks() {
    return (
      <section id="how" className="px-6 py-20">
        <div className="mx-auto max-w-7xl rounded-[32px] bg-white p-8 md:p-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-green-700">Как это работает</p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Простой и понятный путь без перегруза
            </h2>
          </div>
  
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="rounded-[24px] bg-[#f7f8f4] p-6">
                <span className="text-sm font-semibold text-green-700">{step.number}</span>
                <h3 className="mt-3 text-xl font-semibold text-gray-900">{step.title}</h3>
                <p className="mt-3 leading-7 text-gray-600">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }