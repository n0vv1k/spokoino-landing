import {
  ShieldCheck,
  MonitorSmartphone,
  UserRoundSearch,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 py-20 md:py-28">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(187,247,208,0.45),_transparent_35%),radial-gradient(circle_at_top_right,_rgba(191,219,254,0.4),_transparent_30%),linear-gradient(to_bottom,_#f8faf7,_#f7f8f4)]" />

      <div className="absolute -left-20 top-10 -z-10 h-72 w-72 rounded-full bg-green-200/40 blur-3xl" />
      <div className="absolute right-0 top-0 -z-10 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 -z-10 h-64 w-64 rounded-full bg-emerald-100/50 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        <div>
          <span className="inline-block rounded-full border border-white/70 bg-white/80 px-4 py-2 text-sm font-medium text-green-800 shadow-sm backdrop-blur">
            Онлайн-поддержка для вашего внутреннего равновесия
          </span>

          <h1 className="mt-6 max-w-2xl text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
            Становится легче, когда рядом есть профессиональная поддержка
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
            Платформа «Спокойно» помогает подобрать психолога, отслеживать своё
            состояние и выстраивать полезные привычки без давления и лишнего
            стресса.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="rounded-full bg-gray-900 px-6 py-3 text-center text-sm font-medium text-white transition hover:bg-gray-700"
            >
              Начать сейчас
            </a>
            <a
              href="#how"
              className="rounded-full border border-gray-300 bg-white/70 px-6 py-3 text-center text-sm font-medium text-gray-800 backdrop-blur transition hover:bg-white"
            >
              Как это работает
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 shadow-sm backdrop-blur">
              <ShieldCheck size={16} className="text-green-700" />
              <span>Конфиденциальность</span>
            </div>

            <div className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 shadow-sm backdrop-blur">
              <MonitorSmartphone size={16} className="text-green-700" />
              <span>Онлайн-формат</span>
            </div>

            <div className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 shadow-sm backdrop-blur">
              <UserRoundSearch size={16} className="text-green-700" />
              <span>Подбор специалиста</span>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-[32px] border border-white/60 bg-white/80 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.08)] backdrop-blur-xl">
            <div className="rounded-[24px] bg-[linear-gradient(180deg,_#eef6ef_0%,_#f8fbff_100%)] p-6">
              <p className="text-sm text-gray-500">Ваше состояние сегодня</p>
              <h3 className="mt-2 text-2xl font-semibold text-gray-900">
                Спокойствие начинается с маленького шага
              </h3>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-sm text-gray-500">Настроение</p>
                  <p className="mt-1 text-lg font-medium text-gray-900">
                    Стабильное
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-sm text-gray-500">Рекомендация на сегодня</p>
                  <p className="mt-1 text-lg font-medium text-gray-900">
                    10 минут тишины и короткая прогулка
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-sm text-gray-500">Следующая сессия</p>
                  <p className="mt-1 text-lg font-medium text-gray-900">
                    Завтра в 18:30
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -right-10 top-30  hidden rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-lg backdrop-blur md:block">
            <p className="text-xs text-gray-500">Настроение за неделю</p>
            <p className="mt-1 text-sm font-semibold text-gray-900">
              Более стабильное
            </p>
          </div>

          <div className="absolute -bottom-6 right-4 hidden rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-lg backdrop-blur md:block">
            <p className="text-xs text-gray-500">Поддержка</p>
            <p className="mt-1 text-sm font-semibold text-gray-900">
              В удобном темпе
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}