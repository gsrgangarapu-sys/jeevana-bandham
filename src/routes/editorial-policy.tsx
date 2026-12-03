import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/editorial-policy")({
  head: () => ({
    meta: [
      { title: "మా గురించి, రచనా విధానం | జీవన బంధం" },
      { name: "description", content: "జీవన బంధం తెలుగు వ్యాసాల ఉద్దేశం, సమాచార మూలాలు, రచయితలు, నిపుణుల సమీక్ష గురించి తెలుసుకోండి." },
    ],
    links: [{ rel: "canonical", href: "https://www.jeevanabandham.online/editorial-policy" }],
  }),
  component: EditorialPolicy,
});

function EditorialPolicy() {
  return (
    <main className="mx-auto w-full max-w-3xl space-y-6 px-6 py-14">
      <Link className="underline" to="/">జీవన బంధం</Link>
      <h1 className="text-3xl font-bold">మా గురించి, రచనా విధానం</h1>
      <p>కుటుంబంలో ఎదురయ్యే సమస్యల గురించి తెలుగులో మాట్లాడుకోవడానికి జీవన బంధం కథలు, వ్యాసాలు, సహాయం పొందే మార్గాలను అందిస్తుంది.</p>
      <h2 className="text-xl font-semibold">సమాచార మూలాలు</h2>
      <p>ఆరోగ్యం, పిల్లల భద్రత, చట్టం వంటి విషయాలకు అధికారిక మార్గదర్శకాలను జోడించడం మా రచనా ప్రమాణం. కుటుంబ ఉదాహరణలు సందర్భాన్ని అర్థం చేసుకోవడానికి ఉపయోగపడతాయి. వ్యక్తిగత పరిస్థితులకు తగిన సలహా కోసం సంబంధిత నిపుణులను సంప్రదించండి.</p>
      <h2 className="text-xl font-semibold">రచయితలు, సమీక్ష</h2>
      <p>జీవన బంధం ఈ వెబ్‌సైట్ ప్రచురణకర్త. నిపుణుడు ఒక వ్యాసాన్ని సమీక్షించినట్లు నమోదు ఉన్నప్పుడు, వారి పేరు, పాత్ర, సమీక్ష తేదీని వ్యాసంలో పేర్కొంటాం.</p>
      <p><Link className="underline" to="/blog">తెలుగు వ్యాసాలు చదవండి</Link> లేదా <Link className="underline" to="/support">సహాయం పొందే మార్గాలు చూడండి</Link>.</p>
    </main>
  );
}

