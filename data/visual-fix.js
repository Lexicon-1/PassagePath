// Visual-reliability overlay (2026-12-20): no question may mention a picture
// that is not shown. Rewords unseen-picture references and supplies the
// map/chart/caption content in the excerpt where a stem asks about it.
(function(){
  var PATCHES={
    "g1-u1-w5-making-a-map-l06-q011":{excerpt:"Map labels shown in the text: school, library, park, and stores. The key shows green for parks and blue for water."},
    "g1-u1-w5-making-a-map-l09-q014":{excerpt:"Map labels shown in the text: school, library, park, and stores. The key shows green for parks and blue for water."},
    "g1-u1-w5-making-a-map-std-q033":{excerpt:"Map labels shown in the text: school, library, park, and stores."},
    "g1-u1-w5-making-a-map-std-q038":{excerpt:"The text says fields are outdoor green places where plants grow and children can play.",stem:"Use the words to figure out fields. Fields are —"},
    "g3-u5-w1-deep-down-std-q043":{excerpt:"Map labels shown in the text: Grand Canyon, Colorado River, and the village of Supai at the bottom of the canyon."},
    "g4-u5-w2-volcanoes-std-q014":{excerpt:"Caption shown in the text: Boiling lava forms fiery rivers and lakes as it flows down the volcano."},
    "g4-u5-w2-volcanoes-std-q040":{excerpt:"Caption shown in the text: Boiling lava forms fiery rivers and lakes as it flows down the volcano."},
    "g5-u1-w2-life-on-earth-and-beyond-l02-q014":{excerpt:"Map labels shown in the text: Dry Valleys, McMurdo Station, and Chris's research site near McMurdo Station in Antarctica."},
    "g5-u2-w1-far-from-shore-std-q011":{excerpt:"Diagram labels shown in the text: flying bridge, steering station, and big-eye binoculars for spotting whales."},
    "g5-u2-w1-far-from-shore-std-q043":{excerpt:"Caption shown in the text: Odontocetes are toothed whales, such as dolphins."},
    "g5-u4-w3-the-us-constitution-std-q028":{excerpt:"Chart row shown in the text: Third Amendment — soldiers may not be quartered in people's homes without consent."},
    "g5-u5-w2-earths-water-cycle-std-q030":{excerpt:"Features shown in the selection include captions, diagrams, headings, and photographs of the water cycle."},
    "g5-u5-w2-earths-water-cycle-std-q036":{excerpt:"Caption shown in the text: A waterfall pours over rocks as water returns to Earth in the water cycle."}
  };
  function fixString(s){
    if(typeof s!=="string")return s;
    return s
      .replace(/draw two lines like in the picture/g,"draw two lines for the fish")
      .replace(/Look ___ the cat in the picture/g,"Look ___ the cat in the garden")
      .replace(/counted the ___ \(([^)]*)\) in the picture/g,"counted the ___ ($1) on the shelf")
      .replace(/in the picture/g,"on the shelf");
  }
  var seen=new WeakSet();
  function walk(o){
    if(!o||typeof o!=="object"||seen.has(o))return;
    seen.add(o);
    if(Array.isArray(o)){o.forEach(walk);return;}
    if(o.item_id&&PATCHES[o.item_id]){
      var p=PATCHES[o.item_id];
      // Only patch when the live stem is the visual one (overlay order safety).
      if(/map|picture|photograph|diagram|caption|chart|feature/i.test(o.stem||"")){
        if(p.excerpt)o.excerpt=p.excerpt;
        if(p.stem)o.stem=p.stem;
        o.text_evidence="Use the excerpt: "+o.excerpt;
      }
    }
    Object.keys(o).forEach(function(k){
      var v=o[k];
      if(typeof v==="string"&&(k==="excerpt"||k==="stem"||k==="read_aloud"||k==="rationale"||k==="text_evidence"))o[k]=fixString(v);
      else if(v&&typeof v==="object")walk(v);
    });
  }
  [window.READING_SELECTIONS_DATA,window.READING_SKILLS_DATA,window.INTO_G1_READING,window.INTO_G1_GRAMMAR,window.INTO_G1_SPELLING].forEach(walk);
})();
