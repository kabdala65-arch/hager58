import { motion } from 'framer-motion'
import './MessageSection.css'

export default function MessageSection() {
  return (
    <section className="message-section">
      <motion.div
        className="message-wrapper"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="ring-glow-wrapper">
          <div className="ring-glow">
            <span className="ring-heart">🎂</span>
          </div>
        </div>

        <h2 className="message-title">
          <span className="message-lead">كل سنة وانتي طيبة يا أغلى إنسانة في حياتي...</span>
          <span className="signature">هاجر ❤️</span>
        </h2>

        <motion.p
          className="message-text"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          مش هعرف أعبّرلك بالكلام قد إيه انتي غالية، بس حبيت أعملّك المكان ده عشان تحسّي بيه بنفسك في يومك.<br /><br />
          من يوم ١٥ / ٨ / ٢٠٢٣، أول يوم اتقربنا فيه قوي وحكيتلك أسراري وفهمتيني، وانتي من يومها بقيتي كل حاجة في حياتي.<br /><br />
          كل يوم بيعدي وأنا باكتشف حاجة جديدة تخليني أحبك أكتر من اللي فات.
          ضحكتك بتفرحني، وكلامك بيطمّني، وأي يوم تعبان يهون عليّا لما بسمع صوتك.<br /><br />
          ولو الزمن يرجع تاني مليون مرة، هختارك تاني من غير ما أفكر ثانية واحدة.<br /><br />
          يارب السنة الجديدة دي تجيبلك كل اللي نفسك فيه، صحة وفرح وراحة بال،
          وهفضل جنبك في كل الظروف حلوة كانت ولا صعبة، وربنا يديمك في حياتي يا رب.</motion.p>

        <motion.div
          className="message-signature-line"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
        />

        <motion.p
          className="message-from"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
        >
          كل سنة وانتي طيبة يا هاجر بجد من كل قلبي، وربنا يخليكي ليا ويفضل يضحكك طول عمرك 🎂❤️
        </motion.p>
      </motion.div>
    </section>
  )
}
