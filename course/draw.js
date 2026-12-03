// Coordinates use the common 360 by 205 drawing board. Text is also safe for angle labels such as x < y.
export function escapeText(text) {
  return String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}
export function seg(x1,y1,x2,y2,kind='ink') {
  return '<line class="'+kind+'" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'"/>';
}
export function poly(points,kind='shade') {
  return '<polygon class="'+kind+'" points="'+points.map(p=>p.join(',')).join(' ')+'"/>';
}
export function circ(x,y,r,kind='ink') {
  return '<circle class="'+kind+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
}
export function path(d,kind='ink') {
  return '<path class="'+kind+'" d="'+d+'"/>';
}
export function label(x,y,text) {
  return '<text x="'+x+'" y="'+y+'">'+escapeText(text)+'</text>';
}
export function pt(x,y,name,dx=7,dy=-7) {
  const dot=circ(x,y,2.7,'point');
  if(!name)return dot;
  return '<g data-geo-point="'+escapeText(name)+'">'+circ(x,y,9,'geo-hit')+dot+label(x+dx,y+dy,name)+'</g>';
}
// Reuse the same geometry for display and selection. The proof checker sees only Lean terms.
export function part(id, artwork) {
  return '<g data-board-part="'+escapeText(id)+'">'+artwork+'</g>';
}
