import { motion } from "framer-motion";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";
import { projects } from "../../data/projects";
import { useLanguage } from "../../i18n";

const stats = [
  {
    value: "M2",
    label: "Master AI2D",
    description: "Sorbonne Université",
  },
  {
    value: projects.length.toString(),
    label: "Projets techniques",
    description: "IA, données & algorithmique",
  },
  {
    value: "3",
    label: "Axes du profil",
    description: "Recherche opérationnelle · IA agentique · Systèmes multi-agents",
  },
  {
    value: "2027",
    label: "Dernière année de master",
    description: "Stage de fin d'études",
  },
];

export default function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="py-28">
      <Container>
        <SectionTitle
          eyebrow={t("Profil")}
          title={t("Quelques informations clés.")}
          description={t("Un aperçu de mon parcours, de mes projets et de mes principaux domaines techniques.")}
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/[0.06]"
            >
              <h3 className="text-5xl font-black text-cyan-300">
                {stat.value}
              </h3>

              <p className="mt-5 text-xl font-semibold text-white">
                {t(stat.label)}
              </p>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                {t(stat.description)}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
