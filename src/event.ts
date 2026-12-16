export const party = {
  name: 'Shanen', surname: 'Cardines', age: 18,
  start: '2026-12-18T18:00:00+08:00', zone: 'Asia/Manila',
  venue: 'Mama Lagring’s Garden',
  address: 'V.H. Garces St, Poblacion, Talisay, 6045 Cebu',
  schedule: [['5:40 PM','Guest arrival'],['6:00 PM','Shanen’s entrance'],['6:15 PM','Program & 18 specials'],['8:00 PM','Lighting'],['Afterward','After-party']],
  attire: 'Please wear semi-formal attire in pastel shades or cream. Kindly avoid pink.',
  colors: {Cream:'#f9efd3',Sage:'#c5d6bb',Sky:'#bed6ed',Lilac:'#d7c9e8',Butter:'#f7df98'},
  photos: [['bouquet','Shanen holding flowers'],['studio','Seated studio portrait of Shanen'],['leaves','Shanen framed by green leaves'],['butterfly','Shanen looking back over her shoulder']],
}
export const date = (options:Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-US',{...options,timeZone:party.zone}).format(new Date(party.start))

export function remaining(now:number){
  const seconds=Math.max(0,Math.ceil((Date.parse(party.start)-now)/1000))
  return [Math.floor(seconds/86400), Math.floor(seconds/3600)%24, Math.floor(seconds/60)%60, seconds%60]
}
export function validReply(name:string, attendance:string){
  return /\p{L}/u.test(name) && ['yes','no'].includes(attendance)
}
