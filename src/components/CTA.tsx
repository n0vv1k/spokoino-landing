export default function CTA() {
    return (
      <section id="cta" className="px-6 py-20">
        <div className="mx-auto max-w-6xl rounded-[32px] bg-gray-900 px-8 py-16 text-center text-white md:px-16">
          <h2 className="text-3xl font-bold md:text-5xl">
            Вам не нужно справляться со всем в одиночку
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-300">
            Начните с маленького шага: подберите специалиста, который поможет пройти этот путь спокойнее и увереннее.
          </p>
          <a
            href="#"
            className="mt-8 inline-block rounded-full bg-white px-6 py-3 text-sm font-medium text-gray-900 transition hover:bg-gray-200"
          >
            Получить поддержку
          </a>
        </div>
      </section>
    );
  }