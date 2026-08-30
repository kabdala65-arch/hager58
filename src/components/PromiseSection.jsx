import { motion } from 'framer-motion'
import './PromiseSection.css'

export default function PromiseSection() {
  return (
    <section className="promise-section">
      <motion.div
        className="promise-block"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
      >
        <span className="section-tag">أمنيتي ليكي</span>
        <p className="promise-text">
          يارب يوم مولدك ده يبقى بداية سنة حلوة عليكي بجد جد،
          مليانة صحة وضحك وخير، وكل اللي قلبك بيتمناه يتحقق.
          وهفضل جنبك في كل حاجة يا رب، سندك وضهرك، مهما بعد الزمن ♥
        </p>
      </motion.div>

      <motion.div
        className="poem-block"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.2 }}
      >
        <span className="section-tag">كل سنة وانتي طيبة</span>
        <p className="poem-text">
          يارب كل سنة تعدي عليكي تيجي أحلى من اللي قبلها<br />
          ويارب تحققي كل حلم في قلبك، وتوصلي لكل اللي نفسك فيه ♥<br /><br />
          مهما الأيام اتغيّرت، ومهما حياتنا اختلفت<br />
          هفضل شايفك زي أول يوم بالظبط<br />
          وحتى لو كبرنا وكل حاجة حوالينا اتبدّلت<br />
          هيفضل حبي ليكي زي ما هو، من غير ما يتغيّر حرف<br /><br />
          هفضل مبسوط إني عرفتك، وفخور إنك في حياتي<br />
          ومستنيّك في كل مرحلة جاية، وكل عيد ميلاد جاي بعد ده ♥<br /><br />
          مهما تعبنا، ومهما الدنيا قست علينا يوم<br />
          هفضل ماسك إيدك ومكمّلين سوا<br />
          لغاية ما نبقى قاعدين عجايز جنب بعض<br />
          نفتكر كل ده ونضحك زي زمان<br /><br />
          كل سنة وانتي طيبة يا أغلى ما عندي، وكل سنة وانتي أقرب لكل حلمك<br />
          وهفضل حاسس إني أسعد واحد لأني عرفتك ♥♥♥
        </p>
      </motion.div>
    </section>
  )
}
