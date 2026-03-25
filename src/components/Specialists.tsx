import Image from "next/image";

const specialists = [
  {
    name: "Анна Смирнова",
    role: "Клинический психолог",
    exp: "7 лет практики",
    image: "/images/anna.jpg",
  },
  {
    name: "Мария Орлова",
    role: "Семейный психолог",
    exp: "9 лет практики",
    image: "/images/maria.jpg",
  },
  {
    name: "Игорь Васильев",
    role: "Когнитивно-поведенческий терапевт",
    exp: "6 лет практики",
    image: "/images/igor.jpg",
  },
];

export default function Specialists() {
  return (
    <section id="specialists" className="px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-green-700">Специалисты</p>
          <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
            Профессионалы, которым можно доверять
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Наши специалисты работают бережно, внимательно и с опорой на
            современные психологические практики.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {specialists.map((item) => (
            <div
              key={item.name}
              className="group overflow-hidden rounded-[28px] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-72 w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900">
                  {item.name}
                </h3>
                <p className="mt-2 text-gray-600">{item.role}</p>
                <p className="mt-1 text-sm text-gray-500">{item.exp}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}