export default function ContactForm() {
    return (
    <section id="contact" className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-[32px] bg-white p-8 shadow-sm md:grid-cols-2 md:p-12">
          <div>
            <p className="text-sm font-medium text-green-700">Заявка</p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Сделайте первый шаг к поддержке
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-gray-600">
              Оставьте короткую заявку, и мы поможем подобрать подходящего
              специалиста и формат работы под ваш запрос.
            </p>
  
            <div className="mt-8 space-y-4 text-sm text-gray-600">
              <div className="rounded-2xl bg-[#f7f8f4] p-4">
                Бережный подбор специалиста под ваш запрос
              </div>
              <div className="rounded-2xl bg-[#f7f8f4] p-4">
                Конфиденциальность и безопасный формат общения
              </div>
              <div className="rounded-2xl bg-[#f7f8f4] p-4">
                Удобно начать даже без точного понимания проблемы
              </div>
            </div>
          </div>
  
          <form className="space-y-5 rounded-[28px] bg-[#f7f8f4] p-6 md:p-8">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Ваше имя
              </label>
              <input
                id="name"
                type="text"
                placeholder="Например, Анна"
                className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 outline-none transition placeholder:text-gray-400 focus:border-green-500"
              />
            </div>
  
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 outline-none transition placeholder:text-gray-400 focus:border-green-500"
              />
            </div>
  
            <div>
              <label
                htmlFor="format"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Что вам ближе
              </label>
              <select
                id="format"
                className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-green-500"
                defaultValue=""
              >
                <option value="" disabled>
                  Выберите вариант
                </option>
                <option>Индивидуальные сессии</option>
                <option>Подбор специалиста</option>
                <option>Поддержка и сопровождение</option>
                <option>Пока не знаю, нужна консультация</option>
              </select>
            </div>
  
            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Коротко о запросе
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="Опишите, что вас беспокоит или какой формат помощи вы ищете"
                className="w-full resize-none rounded-2xl border border-gray-200 bg-white px-4 py-3 outline-none transition placeholder:text-gray-400 focus:border-green-500"
              />
            </div>
  
            <label className="flex items-start gap-3 text-sm text-gray-600">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
              />
              <span>
                Я соглашаюсь на обработку персональных данных и принимаю условия
                конфиденциальности.
              </span>
            </label>
  
            <button
              type="submit"
              className="w-full rounded-full bg-gray-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-700"
            >
              Отправить заявку
            </button>
          </form>
        </div>
      </section>
    );
  } 