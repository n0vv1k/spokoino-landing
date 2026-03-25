const testimonials = [
    {
      name: "Екатерина, 29 лет",
      text: "Мне понравилось, что здесь нет давления. Всё очень спокойно, понятно и бережно. Уже после первых встреч стало легче.",
    },
    {
      name: "Алексей, 34 года",
      text: "Удобно, что можно быстро подобрать специалиста и не тратить силы на долгий поиск. Сервис выглядит очень человечно.",
    },
    {
      name: "Марина, 26 лет",
      text: "Я начала лучше понимать своё состояние и замечать, как меняется настроение в течение недели. Это действительно помогает.",
    },
  ];
  
  export default function Testimonials() {
    return (
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-green-700">Отзывы</p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Что говорят пользователи
            </h2>
          </div>
  
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.name} className="rounded-[28px] bg-white p-6 shadow-sm">
                <p className="leading-7 text-gray-600">“{item.text}”</p>
                <p className="mt-6 font-semibold text-gray-900">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }