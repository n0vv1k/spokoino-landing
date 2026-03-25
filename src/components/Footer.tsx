export default function Footer() {
    return (
      <footer className="border-t border-gray-200 px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-xl font-bold text-gray-900">Спокойно</h3>
            <p className="mt-2 text-sm text-gray-500">
              Платформа бережной психологической поддержки
            </p>
          </div>
  
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#">Политика конфиденциальности</a>
            <a href="#">Контакты</a>
            <a href="#">Telegram</a>
          </div>
        </div>
      </footer>
    );
  }