// Keep findings tied to the population and intervention that were studied.
const studies = {
  partner: ['Partner touch and pain', 'https://pubmed.ncbi.nlm.nih.gov/32259669/',
    'People reported less heat pain while holding their partner’s hand than while holding a rubber ball. The study did not test resting hands on a back.'],
  touch: ['How touch changes pain signals', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4579551/',
    'In a laboratory study, gentle touch near a painful stimulus reduced some nervous system responses to it. This may help explain temporary relief. The researchers did not compare massage patterns.'],
  slow: ['Slow brushing and heat pain', 'https://pubmed.ncbi.nlm.nih.gov/28263013/',
    'In healthy volunteers, slow brushing reduced experimental heat pain. A brush on skin differs from a hand on an aching back, so the effect may differ too.'],
  speed: ['Touch speed and personal preference', 'https://pubmed.ncbi.nlm.nih.gov/32224227/',
    'People rated strokes on their forearms at different speeds. Preferences varied, so the animation is a guide to direction rather than a prescribed pace.'],
  shoulder: ['Review of massage for shoulder pain', 'https://pubmed.ncbi.nlm.nih.gov/26093806/',
    'Massage sometimes reduced shoulder pain in the short term compared with no treatment. The review did not establish which stroke works best.'],
  back: ['Cochrane review of massage for low-back pain', 'https://www.cochrane.org/evidence/CD001929_massage-low-back-pain',
    'For persistent low-back pain, some trials found short-term improvements in pain and function compared with inactive controls. Confidence in the evidence was low or very low.'],
  compare: ['Two kinds of massage for low-back pain', 'https://pubmed.ncbi.nlm.nih.gov/21727288/',
    'People with chronic nonspecific low-back pain had similar functional results with relaxation and structural massage. The study compared whole treatments, not individual strokes.'],
  flow: ['Skin and limb blood flow after exercise', 'https://pubmed.ncbi.nlm.nih.gov/15292737/',
    'After thigh exercise, massage increased skin blood flow and skin temperature. Researchers found no significant increase in blood flow through the main thigh artery. Warm skin alone cannot tell you how much blood reaches deeper muscles.'],
  lactate: ['Massage and lactate removal after exercise', 'https://pubmed.ncbi.nlm.nih.gov/19997015/',
    'After strenuous handgrip exercise, less lactate left the forearm during massage than during rest. There is no reason to press harder or choose a stroke direction to flush out lactate.']
}

const reasons = {
  settle: ['A comfortable first contact can help someone who tenses up in anticipation of pain. Keeping the palms still lets your partner feel the pressure without the added pull of a moving hand.', 'partner'],
  glide: ['A broad, slow stroke gives the skin a steady touch signal that may temporarily soften the feeling of pain. You may notice warmth at the surface. There’s no need to rub harder to produce it.', 'slow', 'flow'],
  fan: ['Try this for an ache across the tops of the shoulders, where the upper trapezius helps move the shoulder blades. Fanning outward spreads the contact over the soft muscle so one tender spot takes less sustained pressure.', 'shoulder'],
  upper: ['Light touch close to an ache can change how the nervous system processes pain. Small circles keep that touch near the sore area between the shoulder blades without pressing directly into it.', 'touch'],
  lower: ['When a patch of the low back feels sore, try circles around its edges. Gentle touch nearby may turn down the intensity of pain for a while, even if the center is too sensitive to touch.', 'back', 'touch'],
  sweep: ['A short glide can make touch more tolerable when a longer stroke pulls on sensitive skin near the waist. Use it to see whether the area feels less sore with a smaller range of movement.', 'back'],
  waterfall: ['If lifting and replacing both hands makes your partner brace, alternating hands keeps the contact predictable. A steady rhythm may help the back muscles stay relaxed through each change of direction.', 'partner', 'speed'],
  arc: ['For an ache that spans the upper back and shoulders, the curved turn carries gentle touch from one area to the next. It avoids stopping to press at the point where the neck meets the shoulder.', 'shoulder', 'slow'],
  gather: ['The soft squeeze briefly changes the pressure on shoulder muscle. Releasing fully gives a tender area a break between squeezes. Look for a shoulder that feels easier to move afterward. You don’t need to break up a knot.', 'shoulder', 'touch'],
  wave: ['When both sides of the low back ache, alternating short glides lets each side take a lighter turn. Use the rhythm your partner finds soothing. There’s no evidence that trading directions pumps lactate out of the back.', 'back', 'lactate'],
  loops: ['Overlapping circles spread touch along a strip of sore muscle. Touch signals may temporarily dampen pain signals. Moving the circle lets you try that without repeatedly loading one tender spot.', 'touch', 'compare'],
  feather: ['Slow, gentle brushing can stimulate skin nerves that respond to pleasant touch. Ending with very little pressure may feel soothing when the area has had enough kneading. Skip it if it tickles or hurts.', 'slow', 'speed']
}

function evidence(ids){
  return ids.map(id=>{
    const [title,url,result]=studies[id]
    return `<p>${result} <a href="${url}">${title} ↗</a></p>`
  }).join('')
}
function rationale(key){
  const [reason,...ids]=reasons[key]
  return `<section class="reason"><h3>Why this may help</h3><p>${reason}</p>
    <details><summary>What the research shows</summary>${evidence(ids)}</details></section>`
}
function science(){
  return `<details><summary>Does massage increase blood flow or clear lactate?</summary>
    ${evidence(['flow','lactate'])}
    <p>Both studies looked at limbs after exercise. For these back routines, judge a stroke by comfort and how easily you can move afterward. The lesson explanations describe possible benefits. The exact movements have not been tested individually for scoliosis.</p></details>`
}
