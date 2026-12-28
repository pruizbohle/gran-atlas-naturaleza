'use strict';
// Base inmutable de la comparación B9 → B10. Las versiones anteriores siguen
// verificándose por separado con scripts/bal02-b10-historico.cjs.
module.exports=require('./at-revision.cjs').show('c46c16b15b783611d501b851a5254ee0947a15d3','www/js/app.js').toString();
