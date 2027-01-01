import type { Level } from "../learning/level"
import type { Mood, Role } from "../learning/scene"

/** One row per dialogue: its name, who the teacher is, who the learner is, and the mood of each line. */
const table = `
# basics
basic-name tutor learner happy happy curious neutral happy happy
basic-how tutor learner happy happy happy happy encouraging happy
basic-from tutor learner curious neutral neutral curious happy happy
basic-live tutor learner curious neutral neutral curious happy surprised
basic-age tutor learner curious neutral happy surprised happy happy
basic-job tutor learner curious neutral happy curious happy happy
basic-family tutor learner curious happy curious neutral curious neutral
basic-like tutor learner curious happy neutral curious happy happy
basic-this tutor learner curious neutral curious happy curious neutral
basic-speak tutor learner curious neutral curious neutral encouraging happy
basic-polite tutor learner happy neutral curious neutral surprised happy
basic-bye tutor learner thoughtful sad curious happy happy happy
# starter
cafe waiter guest happy curious encouraging happy curious happy
hello tutor learner happy encouraging curious neutral surprised happy
metro man woman curious thoughtful encouraging curious thoughtful happy
market seller customer encouraging surprised curious neutral happy curious
weather woman man curious sad sad thoughtful happy happy
station clerk traveler curious neutral curious thoughtful surprised happy
# children
kid-snack girl mom neutral curious happy curious neutral encouraging
kid-toilet boy dad thoughtful curious sad encouraging curious encouraging
kid-cold boy mom sad curious thoughtful neutral surprised happy
kid-tired girl dad sad curious thoughtful encouraging curious happy
kid-dark boy dad sad curious thoughtful encouraging curious encouraging
kid-comfort girl mom sad curious sad encouraging surprised happy
kid-blocks girl dad curious happy neutral curious happy surprised
kid-fall boy mom sad curious sad thoughtful neutral encouraging
kid-school dad girl curious happy curious happy surprised happy
kid-sorry boy dad sad curious sad thoughtful neutral encouraging
kid-boundary girl mom neutral thoughtful neutral encouraging curious happy
kid-bedtime mom boy encouraging curious happy happy encouraging thoughtful
kid-outside girl dad curious curious happy encouraging curious neutral
kid-angry boy mom sad curious sad thoughtful curious encouraging
# teens
teen-maths teenBoy dad thoughtful curious sad encouraging surprised happy
teen-test teenGirl mom thoughtful curious sad encouraging neutral curious
teen-phone teenBoy friend curious neutral thoughtful curious sad encouraging
teen-plans teenGirl teenBoy curious thoughtful happy curious neutral happy
teen-dance teenGirl dad happy curious neutral thoughtful encouraging happy
teen-game mom teenBoy neutral curious thoughtful neutral encouraging happy
teen-crush teenGirl mom thoughtful encouraging happy curious thoughtful encouraging
teen-friends teenBoy teenGirl thoughtful sad sad neutral encouraging thoughtful
teen-privacy teenGirl friend happy curious thoughtful curious neutral encouraging
teen-money dad teenBoy curious happy curious thoughtful encouraging happy
# partners
couple-morning partnerM partnerF curious happy thoughtful curious surprised happy
couple-day partnerF partnerM happy thoughtful curious neutral happy encouraging
couple-late partnerM partnerF thoughtful curious neutral curious encouraging happy
couple-quiet partnerF partnerM sad curious thoughtful encouraging neutral happy
couple-date partnerM partnerF curious happy thoughtful curious happy happy
couple-keys partnerF partnerM curious thoughtful sad curious surprised happy
couple-listen partnerF partnerM sad surprised thoughtful sad curious happy
couple-affection partnerM partnerF happy happy thoughtful curious encouraging happy
# home
home-wake man woman encouraging curious neutral thoughtful curious happy
home-dress boy mom curious thoughtful sad encouraging curious neutral
home-hands dad girl encouraging curious neutral surprised encouraging happy
home-teeth girl mom curious neutral surprised encouraging curious happy
home-shower woman man curious neutral thoughtful curious neutral happy
home-bath mom boy happy curious encouraging curious surprised happy
home-laundry man woman curious neutral thoughtful encouraging curious happy
home-clean woman man encouraging happy neutral curious thoughtful neutral
home-tidy dad boy curious happy encouraging curious neutral happy
home-rubbish mom teenGirl curious neutral neutral curious thoughtful happy
# food
food-breakfast dad girl curious thoughtful happy curious encouraging happy
food-lunch man woman curious happy thoughtful curious neutral happy
food-dinner woman man curious neutral curious thoughtful encouraging happy
food-tea woman friend curious happy curious thoughtful neutral happy
food-groceries man woman curious neutral thoughtful encouraging curious happy
food-checkout cashier customer curious curious neutral thoughtful curious happy
food-bakery customer seller curious happy neutral curious happy encouraging
food-restaurant waiter guest curious neutral curious thoughtful encouraging happy
food-bill guest waiter curious curious neutral happy thoughtful happy
food-pizza customer seller curious happy neutral curious neutral encouraging
food-courier courier customer curious neutral thoughtful encouraging curious happy
food-cooking man woman curious happy neutral curious neutral happy
food-table dad teenBoy curious happy neutral curious thoughtful happy
food-dishes woman man curious happy encouraging neutral curious happy
# leisure
free-park woman man happy curious thoughtful surprised happy encouraging
free-weather woman man curious happy curious neutral thoughtful encouraging
free-sofa partnerM partnerF curious thoughtful happy curious encouraging happy
free-guitar girl dad curious happy thoughtful encouraging surprised encouraging
free-piano boy mom curious happy thoughtful encouraging curious encouraging
free-tv woman man curious happy curious neutral thoughtful happy
free-radio man woman curious happy surprised curious thoughtful happy
free-dog dad boy curious neutral encouraging curious happy surprised
free-guest woman friend curious happy neutral curious thoughtful happy
# town
town-clothes customer seller curious encouraging thoughtful curious happy encouraging
town-post customer clerk neutral curious neutral thoughtful happy encouraging
town-hair stylist customer curious neutral curious thoughtful encouraging happy
town-work woman colleague curious happy thoughtful neutral surprised encouraging
town-neighbor woman neighbor curious neutral thoughtful encouraging happy happy
town-repeat learner woman thoughtful encouraging curious neutral curious encouraging
# travel
trip-bus passenger driver curious encouraging curious neutral curious happy
trip-tram woman man curious thoughtful curious neutral surprised happy
trip-taxi passenger driver neutral curious thoughtful encouraging curious happy
trip-platform passenger attendant curious neutral curious encouraging thoughtful happy
trip-metro woman man curious neutral curious encouraging surprised happy
trip-holiday man woman curious happy thoughtful curious neutral happy
trip-packing woman man curious thoughtful neutral curious surprised encouraging
trip-checkin agent traveler curious neutral curious neutral happy happy
trip-gate passenger agent curious thoughtful surprised neutral curious encouraging
trip-flight passenger attendant curious happy neutral encouraging curious happy
trip-bag traveler agent sad curious neutral curious thoughtful encouraging
trip-hotel guest reception happy curious neutral happy curious encouraging
trip-beach man woman curious happy surprised encouraging curious happy
trip-boat traveler cashier curious neutral curious happy happy encouraging
trip-sights woman man happy curious curious encouraging surprised happy
# health
care-cold man woman curious sad curious sad encouraging happy
care-appointment patient reception neutral curious thoughtful encouraging happy happy
care-clinic patient nurse neutral curious neutral encouraging curious happy
care-doctor doctor patient curious sad thoughtful neutral curious neutral
care-allergy doctor patient curious neutral curious sad thoughtful neutral
care-pharmacy customer pharmacist curious happy curious neutral thoughtful happy
care-dentist patient doctor sad curious neutral encouraging thoughtful encouraging
care-help woman neighbor sad surprised sad curious sad encouraging
# plans B1
life-interview boss applicant neutral thoughtful curious happy curious encouraging
life-late friend learner sad sad thoughtful sad neutral encouraging
life-flat landlord tenant neutral curious neutral thoughtful encouraging neutral
life-noise neighbor learner sad surprised neutral sad encouraging encouraging
life-lost agent traveler curious thoughtful curious neutral encouraging happy
life-habit friend learner surprised happy curious thoughtful thoughtful encouraging
life-move friend learner neutral curious thoughtful encouraging curious encouraging
life-return clerk customer neutral sad curious neutral neutral encouraging
life-concert friend learner curious happy thoughtful thoughtful happy encouraging
life-report colleague learner sad encouraging thoughtful encouraging happy happy
life-stress doctor patient curious sad curious sad encouraging encouraging
life-chores partnerF partnerM sad surprised thoughtful thoughtful encouraging happy
# opinions B2
view-office colleague learner thoughtful thoughtful neutral thoughtful curious encouraging
view-phones friend learner curious thoughtful thoughtful thoughtful surprised encouraging
view-climate friend learner thoughtful thoughtful encouraging thoughtful neutral happy
view-salary boss colleague neutral thoughtful thoughtful neutral encouraging happy
view-news friend learner surprised thoughtful curious thoughtful surprised happy
view-mistake colleague learner sad surprised thoughtful sad encouraging encouraging
view-art friend learner surprised thoughtful thoughtful encouraging curious thoughtful
view-park neighbor learner sad surprised neutral thoughtful encouraging encouraging
view-quit friend learner sad curious thoughtful encouraging thoughtful encouraging
view-film friend learner curious thoughtful sad thoughtful thoughtful encouraging
view-risk colleague learner curious thoughtful thoughtful encouraging surprised encouraging
view-languages friend learner curious thoughtful thoughtful encouraging curious happy
`
export type Scene = { id: string; speakers: readonly [Role, Role]; moods: Mood[] }
/** Topics with a `level` were written for it. The dialogues of the others belong to A1 or A2, see `levelOf`. */
export type Topic = { id: string; level?: Level; scenes: Scene[] }
export const topics: Topic[] = []
for (const row of table.trim().split("\n")) {
  const [id, ...rest] = row.replace("# ", "").split(" ")
  if (row.startsWith("#")) topics.push({ id, level: rest[0] as Level | undefined, scenes: [] })
  else topics.at(-1)!.scenes.push({ id, speakers: [rest[0] as Role, rest[1] as Role], moods: rest.slice(2) as Mood[] })
}
