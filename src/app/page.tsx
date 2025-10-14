/* eslint-disable react/no-unescaped-entities */

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-200 text-gray-900 p-6">
      <div className="max-w-3xl text-center space-y-6">
        <h1 className="text-4xl font-bold text-gray-800">
          🚀 API de Justification de Texte
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          Ce projet a été réalisé dans le cadre du test technique
          <strong> Full Stack Developer TicTacTrip</strong>.
          <br />
          Il s&apos;agit d&apos;une <strong>API REST</strong> développée avec
          <strong> Next.js (App Router)</strong> et
          <strong> TypeScript</strong>, permettant de justifier un texte à
          <strong> 80 caractères par ligne</strong>.
        </p>

        <div className="p-4 bg-white rounded-2xl shadow-md text-left">
          <h2 className="text-2xl font-semibold mb-2">
            🧠 Endpoints disponibles
          </h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-800">
            <li>
              <code className="bg-gray-100 px-2 py-1 rounded">
                POST /api/token
              </code>{" "}
              → Génère un token d&apos;authentification unique à partir
              d&apos;un email.
            </li>
            <li>
              <code className="bg-gray-100 px-2 py-1 rounded">
                POST /api/justify
              </code>{" "}
              → Justifie le texte à 80 caractères par ligne (auth requis).
            </li>
          </ul>
        </div>

        <div className="p-4 bg-white rounded-2xl shadow-md text-left">
          <h2 className="text-2xl font-semibold mb-2">
            📘 Exemple d&apos;utilisation
          </h2>
          <p className="text-sm text-gray-800">
            1️⃣ Obtenir un token :
            <pre className="bg-gray-100 rounded-lg p-2 overflow-auto mt-1 text-sm">
              curl -X POST https://tictactrip-justify.vercel.app/api/token \ -H
              "Content-Type: application/json" \ -d '
              {"email" + ":" + "test@test.test"}'
            </pre>
            <br />
            2️⃣ Justifier un texte :
            <pre className="bg-gray-100 rounded-lg p-2 overflow-auto mt-1 text-sm">
              curl -X POST https://tictactrip-justify.vercel.app/api/justify \
              -H "Authorization: Bearer VOTRE_TOKEN" \ -H "Content-Type:
              text/plain" \ --data-binary "Lorem ipsum dolor sit amet
              consectetur adipiscing elit..."
            </pre>
          </p>
        </div>
      </div>
    </main>
  );
}
