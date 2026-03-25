const plans = [
    {
      title: "Базовый",
      price: "0 ₽",
      features: ["Подбор специалиста", "Краткая анкета состояния", "Базовые рекомендации"],
    },
    {
      title: "Комфорт",
      price: "1 990 ₽",
      features: ["Подбор психолога", "Трекер настроения", "Запись на онлайн-сессии"],
      highlight: true,
    },
    {
      title: "Премиум",
      price: "4 990 ₽",
      features: ["Персональный подбор", "Расширенная аналитика", "Приоритетная поддержка"],
    },
  ];
  
  export default function Pricing() {
    return (
      <section id="prices" className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-green-700">Тарифы</p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Выберите комфортный формат поддержки
            </h2>
          </div>
  
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.title}
                className={`rounded-[28px] p-6 shadow-sm ${
                  plan.highlight ? "bg-gray-900 text-white" : "bg-white text-gray-900"
                }`}
              >
                <h3 className="text-2xl font-semibold">{plan.title}</h3>
                <p className="mt-4 text-4xl font-bold">{plan.price}</p>
  
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className={plan.highlight ? "text-gray-200" : "text-gray-600"}
                    >
                      • {feature}
                    </li>
                  ))}
                </ul>
  
                <button
                  className={`mt-8 w-full rounded-full px-5 py-3 text-sm font-medium transition ${
                    plan.highlight
                      ? "bg-white text-gray-900 hover:bg-gray-200"
                      : "bg-gray-900 text-white hover:bg-gray-700"
                  }`}
                >
                  Выбрать тариф
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }