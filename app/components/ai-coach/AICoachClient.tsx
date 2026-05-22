'use client'

import { useState, useRef, useEffect, useCallback } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

type Tab       = 'chat' | 'planner' | 'progress'
type Goal      = 'weight-loss' | 'muscle-gain' | 'endurance' | 'flexibility'
type Level     = 'beginner' | 'intermediate' | 'advanced'
type DayCount  = 3 | 4 | 5 | 6
type Equipment = 'home' | 'dumbbells' | 'gym'

interface Message {
  id: number
  role: 'user' | 'ai'
  text: string
}

interface Exercise {
  name: string
  sets: number
  reps: string
  rest: string
  tip?: string
}

interface DayPlan {
  day: string
  label: string
  color: string
  isRest: boolean
  exercises: Exercise[]
}

interface PR {
  id: number
  lift: string
  value: string
  date: string
}

// ─── Config ───────────────────────────────────────────────────────────────────

const GOAL_CFG: Record<Goal, { label: string; desc: string; color: string; emoji: string; gradient: string }> = {
  'weight-loss': {
    label: 'Weight Loss', desc: 'Burn fat, preserve muscle', color: '#f43f5e',
    emoji: '🔥', gradient: 'linear-gradient(135deg,#f43f5e,#dc2626)',
  },
  'muscle-gain': {
    label: 'Muscle Gain', desc: 'Build size and strength', color: '#22c55e',
    emoji: '💪', gradient: 'linear-gradient(135deg,#22c55e,#16a34a)',
  },
  'endurance': {
    label: 'Endurance', desc: 'Boost stamina and cardio', color: '#3b82f6',
    emoji: '🏃', gradient: 'linear-gradient(135deg,#3b82f6,#2563eb)',
  },
  'flexibility': {
    label: 'Flexibility', desc: 'Mobility, recovery & feel good', color: '#a78bfa',
    emoji: '🧘', gradient: 'linear-gradient(135deg,#a78bfa,#7c3aed)',
  },
}

const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const QUICK_PROMPTS = [
  { emoji: '🥩', text: 'How much protein do I need daily?' },
  { emoji: '🔥', text: 'Best exercises for fat loss?' },
  { emoji: '💪', text: 'How to build muscle fast?' },
  { emoji: '🏃', text: 'How do I improve running endurance?' },
  { emoji: '😴', text: 'How important is sleep for gains?' },
  { emoji: '🥗', text: 'What should I eat before a workout?' },
  { emoji: '📅', text: 'How many rest days do I need?' },
  { emoji: '💊', text: 'Best supplements for beginners?' },
]

// ─── AI Response Engine ───────────────────────────────────────────────────────

function getAIResponse(msg: string): string {
  const m = msg.toLowerCase()

  if (m.includes('protein') || m.includes('macro') || m.includes('amino')) {
    return `**Protein — The Most Important Macro**

For most goals, here's what the research says:

- **Muscle Gain:** 0.7–1.0 g per lb of bodyweight (1.6–2.2 g/kg)
- **Weight Loss:** 0.8–1.2 g per lb — high protein preserves muscle in a deficit
- **Maintenance:** 0.5–0.7 g per lb is sufficient

**Best sources ranked by leucine content (triggers muscle synthesis):**
1. Whey protein — 24g per scoop, fastest absorbing
2. Chicken breast — 31g per 100g, very lean
3. Eggs — 13g per 2 eggs, complete amino profile
4. Greek yogurt — 17g per container, great for snacks
5. Salmon — 20g per 100g plus omega-3s

**Pro tip:** Distribute protein across 3–5 meals rather than loading it all at once — this maximizes muscle protein synthesis throughout the day.`
  }

  if (m.includes('fat loss') || m.includes('lose weight') || m.includes('weight loss') || m.includes('cut') || m.includes('burn fat') || m.includes('fat burn')) {
    return `**Science-Backed Fat Loss Strategy**

The fundamentals — in order of importance:

1. **Calorie deficit** — 300–500 kcal below TDEE is the sweet spot. Sustainable and preserves muscle.
2. **High protein** — 1 g/lb of bodyweight prevents muscle loss while cutting.
3. **Resistance training** — builds muscle, keeps metabolism elevated, improves body composition beyond what the scale shows.
4. **HIIT cardio** — 2–3× per week burns more fat in less time than steady-state. Try 20 min: 30s sprint / 90s walk.

**Best fat-loss exercises:** compound lifts (squat, deadlift, bench), kettlebell swings, jump rope, hill sprints — these burn the most calories and preserve the most muscle.

**One key insight:** A 500 kcal daily deficit burns roughly 1 lb of fat per week. Anything faster risks losing muscle and tanking your metabolism. Slow and steady wins here.`
  }

  if (m.includes('muscle') || m.includes('bulk') || m.includes('mass') || m.includes('gain') || m.includes('hypertrophy') || m.includes('build')) {
    return `**Building Muscle — The Full Blueprint**

**The 5 levers that matter most:**

1. **Progressive overload** — add weight or reps every week. This is non-negotiable.
2. **Volume** — 10–20 weekly sets per muscle group for intermediates. Start at 10, add 2 sets per week.
3. **Compound-first** — squat, deadlift, bench, overhead press, rows. These drive the most growth.
4. **Caloric surplus** — 200–300 kcal above maintenance for a lean bulk. More = more fat.
5. **Sleep 7–9 hours** — 70% of growth hormone is released during deep sleep. Non-negotiable.

**Best split for muscle gain:**
- Beginner: 3× full body (Mon/Wed/Fri)
- Intermediate: 4× Upper/Lower
- Advanced: 6× Push/Pull/Legs

**Realistic expectations:** Natural lifters gain 0.5–1 lb of muscle per month in year 1. Year 2: 0.25–0.5 lb/month. Anyone promising more is selling something.`
  }

  if (m.includes('endur') || m.includes('run') || m.includes('cardio') || m.includes('stamina') || m.includes('cardiovascular') || m.includes('vo2')) {
    return `**Endurance Training — Building Your Engine**

**The 80/20 rule of endurance:** 80% of training at easy effort (Zone 2), 20% hard. Most people do the opposite.

**Zone 2 (aerobic base):** Conversational pace. 3–4× per week. This is where you build mitochondria.
**Tempo runs:** "Comfortably hard" pace, 20–40 min, 1× per week. Raises lactate threshold.
**Intervals:** 4–6 × 400m at 5K pace with equal rest, 1× per week. Raises VO2 max.

**10% rule:** Never increase weekly mileage by more than 10% per week — the most common cause of running injuries.

**Supporting work:**
- Strength train 2×/week — strengthens tendons, reduces injury risk, improves running economy
- Prioritize sleep — your aerobic adaptations happen during recovery, not during the run

**Timeline:** VO2 max improves ~15% in 8–12 weeks of consistent training. You'll feel the difference in 3–4 weeks.`
  }

  if (m.includes('sleep') || m.includes('recovery') || m.includes('rest')) {
    return `**Sleep — The Most Underrated Performance Tool**

7–9 hours isn't a lifestyle preference, it's a training variable.

**What happens when you sleep:**
- 70% of daily growth hormone release occurs during deep sleep (stage 3)
- Muscle protein synthesis peaks overnight
- Central nervous system recovers from heavy training loads
- Testosterone production resets (sleep deprivation cuts T by up to 15%)

**Practical optimization:**
- Keep room at 65–68°F (18–20°C) — cooler is better
- No screens 30–60 min before bed (blue light delays melatonin by up to 3 hours)
- Consistent sleep/wake times — even on weekends
- Magnesium glycinate 400mg before bed: improves sleep quality and reduces cramping

**Active recovery days:** 20–30 min easy walk, yoga, or swimming. Blood flow speeds up tissue repair without adding stress.

**Warning sign:** Resting heart rate elevated 5+ bpm above baseline = you haven't recovered. Train easy or rest.`
  }

  if (m.includes('eat before') || m.includes('pre-workout') || m.includes('pre workout') || m.includes('preworkout') || m.includes('before workout') || m.includes('post workout') || m.includes('after workout')) {
    return `**Workout Nutrition — Timing & Composition**

**2–3 hours before training (full meal):**
- 30–50g protein (chicken, fish, eggs)
- 40–60g complex carbs (rice, oats, sweet potato)
- Minimal fat (slows digestion — save it for other meals)

**30–60 min before (light snack):**
- Banana + whey shake
- Rice cakes + peanut butter
- Greek yogurt + berries

**Caffeine:** 3–6 mg/kg bodyweight, 30–45 min before. Proven to improve strength output, endurance, and focus. A large coffee (200–400mg caffeine) is the most cost-effective pre-workout.

**Post-workout (within 1–2 hours):**
- 30–40g protein — starts muscle protein synthesis
- 40–80g carbs — replenishes glycogen
- The "anabolic window" is wider than people think (2–3 hours), so don't panic about timing

**If training fasted:** At minimum, have a protein shake post-workout immediately.`
  }

  if (m.includes('rest day') || m.includes('how many days') || m.includes('days per week') || m.includes('overtrain') || m.includes('frequency')) {
    return `**Training Frequency — Finding Your Optimal Volume**

**By experience level:**
- **Beginners (0–1 year):** 3 days/week full body — linear progression is fast; recovery matters more than frequency
- **Intermediate (1–3 years):** 4–5 days/week — splits like Upper/Lower or PPL
- **Advanced (3+ years):** 5–6 days/week — higher frequency per muscle group needed to keep progressing

**Recovery rule:** Each muscle group needs 48–72 hours between sessions. Soreness alone isn't the indicator — performance in the next session is.

**Signs of overtraining:**
- Strength declining for 1+ week straight
- Persistent joint pain (not DOMS)
- Poor sleep quality despite fatigue
- Loss of motivation, irritability
- Resting heart rate 5+ bpm above baseline

**The truth:** Most beginners are undertrained, not overtrained. If in doubt, add a day. If performance drops, remove one.`
  }

  if (m.includes('supplement') || m.includes('creatine') || m.includes('vitamin') || m.includes('bcaa') || m.includes('protein powder')) {
    return `**Evidence-Based Supplements — Ranked**

**Tier 1 — Buy these, they work:**
- **Creatine Monohydrate** 5g/day — improves strength 5–15%, power output, cognitive function. Most studied supplement in sports science. $0.05/day.
- **Caffeine** 3–6mg/kg pre-workout — enhances strength, endurance, focus
- **Whey Protein** — convenient way to hit protein targets. Not magic, just food.

**Tier 2 — Beneficial for most people:**
- **Vitamin D3** 2000–4000 IU/day — 70%+ of gym-goers are deficient. Affects testosterone, immune function, mood.
- **Omega-3** 2–4g EPA/DHA/day — reduces inflammation, improves recovery, cardiovascular health
- **Magnesium Glycinate** 400mg before bed — better sleep, reduces cramping, improves insulin sensitivity

**Tier 3 — Skip (or limited evidence):**
- BCAAs — redundant if you're hitting protein targets
- Most fat burners — minimal effect, some risky ingredients
- Testosterone boosters — almost entirely marketing
- Pre-workouts beyond caffeine — you're paying for stimulants + filler

**Start with:** Creatine + Vitamin D3. Add the others as budget allows.`
  }

  if (m.includes('beginner') || m.includes('start') || m.includes('new to') || m.includes('just started') || m.includes('first time')) {
    return `**Beginner's Blueprint — Your First 90 Days**

**The single most important rule:** consistency beats optimization. The best program is the one you actually do.

**Training:**
- 3× full body sessions per week (Mon/Wed/Fri)
- Master these 5 movement patterns: squat, hip hinge, push, pull, carry
- Add weight every session you can — novice gains are fast, enjoy them

**Best beginner programs:**
- **StrongLifts 5×5** — barbell, gym-based, linear progression built in
- **Beginner Bodyweight Routine** — no equipment needed
- **Starting Strength** — the gold standard for barbell beginners

**Nutrition (keep it simple):**
1. Hit 0.7g protein per lb of bodyweight
2. Eat mostly whole foods
3. Don't cut calories while starting — fuel the adaptation

**What NOT to do:**
- Don't skip legs (biggest hormonal stimulus + largest muscle groups)
- Don't jump to advanced programs because they look cooler
- Don't obsess over supplements before mastering sleep, diet, and consistency

**Reality check:** In 3 months of consistent training, you'll be a different person. Trust the process.`
  }

  if (m.includes('squat') || m.includes('deadlift') || m.includes('bench') || m.includes('form') || m.includes('technique')) {
    return `**Big 3 Form Guide — The Non-Negotiables**

**Squat:**
- Feet shoulder-width, toes 15–30° out
- Chest tall, core braced (brace like you're about to take a punch)
- Knees track over toes throughout
- Hip crease below knee for full depth (ATG if mobility allows)
- Drive through full foot — not just heels

**Deadlift:**
- Bar over mid-foot (about 1 inch from shins at setup)
- Hinge at hips, neutral spine — don't round the lower back
- Lats engaged — "protect your armpits" cue
- Push the floor away; the bar should drag up your shins
- Lock hips and knees simultaneously at lockout

**Bench Press:**
- Retract and depress scapulae — create a "shelf"
- Natural arch in lower back (butt stays glued to bench)
- Bar touches lower chest, ~75° elbow angle
- Full grip — thumb wrapped around the bar always
- Drive feet into the floor for leg drive

**Universal rule:** If you can't maintain form, drop the weight 20% and rebuild. Ego lifting builds injuries, not muscle.`
  }

  // Default
  return `**Hey, I'm your AI Coach!**

I'm here to give you science-backed fitness guidance. Ask me anything about:

- 💪 **Training** — workout splits, exercise selection, progressive overload
- 🥗 **Nutrition** — macros, calories, meal timing, what to eat pre/post workout
- 🔥 **Fat Loss** — calorie deficits, cardio programming, body recomposition
- 📈 **Muscle Gain** — hypertrophy, bulking, the science of building mass
- 🏃 **Endurance** — running, cycling, VO2 max, Zone 2 training
- 😴 **Recovery** — sleep optimization, rest days, active recovery
- 💊 **Supplements** — what's worth buying vs. what's marketing hype
- 🎯 **Beginner Advice** — where to start, best programs, common mistakes

What would you like to work on?`
}

// ─── Workout Plan Generator ───────────────────────────────────────────────────

type ExercisePool = Record<Equipment, Exercise[]>

const PUSH_EXERCISES: ExercisePool = {
  gym: [
    { name: 'Barbell Bench Press',   sets: 4, reps: '6–8',   rest: '2–3 min', tip: 'Retract scapulae, full grip' },
    { name: 'Incline DB Press',      sets: 3, reps: '8–10',  rest: '90s',     tip: '30° incline, elbows at 75°' },
    { name: 'Cable Chest Fly',       sets: 3, reps: '12–15', rest: '60s',     tip: 'Full stretch at bottom' },
    { name: 'Overhead Press',        sets: 3, reps: '6–8',   rest: '2 min',   tip: 'Bar clears face, not behind neck' },
    { name: 'Lateral Raises',        sets: 4, reps: '15–20', rest: '45s',     tip: 'Slight forward lean, pinky up' },
    { name: 'Tricep Pushdowns',      sets: 3, reps: '12–15', rest: '60s',     tip: 'Elbows pinned to sides' },
  ],
  dumbbells: [
    { name: 'DB Bench Press',        sets: 4, reps: '8–12',  rest: '90s',     tip: 'Full ROM, neutral wrist angle' },
    { name: 'Incline DB Press',      sets: 3, reps: '10–12', rest: '75s',     tip: 'Use a bench or couch at angle' },
    { name: 'DB Flyes',              sets: 3, reps: '12–15', rest: '60s',     tip: 'Slight bend in elbows throughout' },
    { name: 'DB Shoulder Press',     sets: 3, reps: '10–12', rest: '75s',     tip: 'Don\'t flare elbows too wide' },
    { name: 'DB Lateral Raises',     sets: 4, reps: '15–20', rest: '45s' },
    { name: 'Overhead Tricep Ext.',  sets: 3, reps: '12–15', rest: '60s',     tip: 'Keep upper arm vertical' },
  ],
  home: [
    { name: 'Push-ups',              sets: 4, reps: '15–20', rest: '60s',     tip: 'Full ROM, core braced' },
    { name: 'Wide Push-ups',         sets: 3, reps: '12–15', rest: '60s',     tip: 'Emphasizes chest' },
    { name: 'Diamond Push-ups',      sets: 3, reps: '10–15', rest: '60s',     tip: 'Emphasizes triceps' },
    { name: 'Pike Push-ups',         sets: 3, reps: '10–12', rest: '60s',     tip: 'Hips high, works shoulders' },
    { name: 'Tricep Chair Dips',     sets: 3, reps: '12–15', rest: '60s' },
    { name: 'Decline Push-ups',      sets: 3, reps: '10–15', rest: '60s',     tip: 'Feet elevated on chair' },
  ],
}

const PULL_EXERCISES: ExercisePool = {
  gym: [
    { name: 'Pull-ups / Lat Pulldown', sets: 4, reps: '6–10',  rest: '2 min',   tip: 'Full hang at bottom, chin over bar' },
    { name: 'Barbell Rows',          sets: 4, reps: '6–8',   rest: '90s',     tip: 'Chest up, hinge at hips, elbows back' },
    { name: 'Seated Cable Rows',     sets: 3, reps: '10–12', rest: '75s',     tip: 'Squeeze scapulae at peak contraction' },
    { name: 'Face Pulls',            sets: 3, reps: '15–20', rest: '60s',     tip: 'External rotation at end range' },
    { name: 'Hammer Curls',         sets: 3, reps: '10–12', rest: '60s' },
    { name: 'Barbell Curls',        sets: 3, reps: '10–12', rest: '60s',     tip: 'No swinging, full supination' },
  ],
  dumbbells: [
    { name: 'DB Rows',              sets: 4, reps: '10–12 ea', rest: '75s',   tip: 'Elbow drives back and up' },
    { name: 'Renegade Rows',        sets: 3, reps: '8–10 ea',  rest: '75s',   tip: 'Core braced, no hip rotation' },
    { name: 'DB Romanian Deadlift', sets: 3, reps: '10–12',    rest: '90s',   tip: 'Feel hamstring stretch at bottom' },
    { name: 'Reverse Flyes',        sets: 3, reps: '12–15',    rest: '60s',   tip: 'Slight bend in elbows, lead with elbows' },
    { name: 'Hammer Curls',         sets: 3, reps: '10–12',    rest: '60s' },
    { name: 'DB Curls',             sets: 3, reps: '10–12',    rest: '60s',   tip: 'Full supination at top' },
  ],
  home: [
    { name: 'Inverted Rows (table)', sets: 4, reps: '10–15',   rest: '75s',   tip: 'Keep body in straight line' },
    { name: 'Doorframe Rows',       sets: 3, reps: '10–15',    rest: '60s',   tip: 'Lean back, pull chest to hands' },
    { name: 'Superman',             sets: 3, reps: '15',        rest: '60s',   tip: 'Hold 2s at top, squeeze glutes' },
    { name: 'Good Mornings',        sets: 3, reps: '15–20',    rest: '60s',   tip: 'Hands behind head, deep hip hinge' },
    { name: 'Chin-ups (if pullup bar)', sets: 3, reps: '6–10', rest: '90s' },
    { name: 'Glute Bridges',        sets: 3, reps: '20–25',    rest: '60s' },
  ],
}

const LEGS_EXERCISES: ExercisePool = {
  gym: [
    { name: 'Barbell Back Squat',   sets: 4, reps: '5–8',   rest: '2–3 min', tip: 'Hip crease below knee, knees track toes' },
    { name: 'Romanian Deadlift',    sets: 4, reps: '8–10',  rest: '2 min',   tip: 'Soft bend in knees, push hips back' },
    { name: 'Leg Press',            sets: 3, reps: '10–12', rest: '90s',     tip: 'Don\'t lock knees at top' },
    { name: 'Walking Lunges',       sets: 3, reps: '12 ea', rest: '75s',     tip: 'Front shin vertical' },
    { name: 'Leg Curl',             sets: 3, reps: '12–15', rest: '60s' },
    { name: 'Calf Raises',          sets: 4, reps: '15–20', rest: '60s',     tip: 'Full stretch at bottom' },
  ],
  dumbbells: [
    { name: 'Goblet Squat',         sets: 4, reps: '10–15', rest: '90s',     tip: 'Elbows inside knees at bottom' },
    { name: 'DB Romanian Deadlift', sets: 4, reps: '10–12', rest: '90s',     tip: 'Neutral spine, hamstring stretch' },
    { name: 'DB Split Squat',       sets: 3, reps: '10–12 ea', rest: '75s',  tip: 'Front knee tracks over toe' },
    { name: 'DB Step-ups',          sets: 3, reps: '10–12 ea', rest: '60s' },
    { name: 'DB Lateral Lunges',    sets: 3, reps: '10 ea', rest: '60s' },
    { name: 'DB Calf Raises',       sets: 4, reps: '15–20', rest: '45s' },
  ],
  home: [
    { name: 'Bodyweight Squats',    sets: 4, reps: '20–25', rest: '60s',     tip: 'Pause 2s at bottom' },
    { name: 'Split Squats',         sets: 3, reps: '15–20 ea', rest: '60s' },
    { name: 'Glute Bridges',        sets: 4, reps: '20–25', rest: '60s',     tip: 'Squeeze glutes at top' },
    { name: 'Reverse Lunges',       sets: 3, reps: '15 ea', rest: '60s' },
    { name: 'Wall Sit',             sets: 3, reps: '45–60s', rest: '60s' },
    { name: 'Calf Raises',          sets: 4, reps: '25–30', rest: '45s' },
  ],
}

const CORE_EXERCISES: Exercise[] = [
  { name: 'Plank',              sets: 3, reps: '45–60s',    rest: '60s', tip: 'Straight line, head to heels' },
  { name: 'Dead Bug',           sets: 3, reps: '10 ea side', rest: '60s', tip: 'Lower back flat on floor' },
  { name: 'Russian Twists',     sets: 3, reps: '20 total',  rest: '60s' },
  { name: 'Hollow Body Hold',   sets: 3, reps: '30s',       rest: '60s' },
  { name: 'Bicycle Crunches',   sets: 3, reps: '20 total',  rest: '60s' },
  { name: 'Ab Wheel Rollout',   sets: 3, reps: '8–12',      rest: '75s',  tip: 'Keep lower back neutral' },
]

const CARDIO_EXERCISES: Exercise[] = [
  { name: 'Jump Rope',          sets: 5, reps: '2 min on / 30s off', rest: '30s' },
  { name: 'Burpees',            sets: 4, reps: '10–15',   rest: '60s', tip: 'Jump at top, push-up at bottom' },
  { name: 'Mountain Climbers',  sets: 4, reps: '30s on / 15s off', rest: '30s' },
  { name: 'Box Jumps',          sets: 4, reps: '8–10',    rest: '90s', tip: 'Land soft, step down' },
  { name: 'High Knees',         sets: 4, reps: '30s',     rest: '30s' },
  { name: 'Jumping Jacks',      sets: 3, reps: '1 min',   rest: '30s' },
]

const MOBILITY_EXERCISES: Exercise[] = [
  { name: 'Hip Flexor Stretch',     sets: 3, reps: '60s ea side', rest: '30s', tip: 'Drive hip toward floor' },
  { name: 'World\'s Greatest Stretch', sets: 3, reps: '8 ea side', rest: '30s' },
  { name: 'Cat-Cow',                sets: 3, reps: '10',         rest: '30s',  tip: 'Breathe out on cat, in on cow' },
  { name: 'Pigeon Pose',            sets: 3, reps: '60s ea side', rest: '30s' },
  { name: 'Thoracic Rotations',     sets: 3, reps: '10 ea side', rest: '30s' },
  { name: 'Ankle Circles',          sets: 2, reps: '10 ea direction', rest: '30s' },
  { name: 'Standing Quad Stretch',  sets: 3, reps: '45s ea side', rest: '30s' },
  { name: 'Downward Dog Flow',      sets: 3, reps: '10 flows',   rest: '30s' },
]

function getExercises(pool: ExercisePool, equipment: Equipment, count: number): Exercise[] {
  const list = pool[equipment] ?? pool.home
  return list.slice(0, count)
}

function generatePlan(goal: Goal, level: Level, days: DayCount, equipment: Equipment): DayPlan[] {
  const rest: DayPlan = { day: '', label: 'Rest & Recovery', color: '#6b7280', isRest: true, exercises: [] }

  // Define splits per day count
  type DayType = 'push' | 'pull' | 'legs' | 'full' | 'cardio' | 'upper' | 'lower' | 'mobility' | 'rest'
  const splits: Record<DayCount, DayType[]> = {
    3: ['full', 'rest', 'full', 'rest', 'full', 'rest', 'rest'],
    4: ['push', 'pull', 'rest', 'legs', 'rest', 'upper', 'rest'],
    5: ['push', 'pull', 'legs', 'rest', 'push', 'pull', 'rest'],
    6: ['push', 'pull', 'legs', 'rest', 'push', 'pull', 'rest'],
  }

  // Override splits for endurance / flexibility goals
  const enduranceSplits: Record<DayCount, DayType[]> = {
    3: ['cardio', 'rest', 'full', 'rest', 'cardio', 'rest', 'rest'],
    4: ['cardio', 'full', 'rest', 'cardio', 'rest', 'full', 'rest'],
    5: ['cardio', 'full', 'cardio', 'rest', 'cardio', 'full', 'rest'],
    6: ['cardio', 'full', 'cardio', 'full', 'cardio', 'full', 'rest'],
  }

  const flexSplits: Record<DayCount, DayType[]> = {
    3: ['mobility', 'rest', 'full', 'rest', 'mobility', 'rest', 'rest'],
    4: ['mobility', 'full', 'rest', 'mobility', 'rest', 'full', 'rest'],
    5: ['mobility', 'full', 'mobility', 'cardio', 'rest', 'mobility', 'rest'],
    6: ['mobility', 'full', 'mobility', 'cardio', 'mobility', 'full', 'rest'],
  }

  const activeSplits =
    goal === 'endurance'   ? enduranceSplits :
    goal === 'flexibility' ? flexSplits      : splits

  const exCount = level === 'beginner' ? 4 : level === 'intermediate' ? 5 : 6

  const colorMap: Record<DayType, string> = {
    push:     '#f97316',
    pull:     '#8b5cf6',
    legs:     '#22c55e',
    full:     '#3b82f6',
    cardio:   '#f43f5e',
    upper:    '#fbbf24',
    lower:    '#10b981',
    mobility: '#a78bfa',
    rest:     '#6b7280',
  }

  const labelMap: Record<DayType, string> = {
    push:     'Push Day — Chest, Shoulders & Triceps',
    pull:     'Pull Day — Back & Biceps',
    legs:     'Legs Day — Quads, Hamstrings & Glutes',
    full:     'Full Body',
    cardio:   'Cardio & HIIT',
    upper:    'Upper Body',
    lower:    'Lower Body',
    mobility: 'Mobility & Flexibility',
    rest:     'Rest & Recovery',
  }

  function buildDay(type: DayType, dayName: string): DayPlan {
    if (type === 'rest') return { ...rest, day: dayName }

    let exercises: Exercise[] = []

    if (type === 'push') {
      exercises = [...getExercises(PUSH_EXERCISES, equipment, exCount - 1), CORE_EXERCISES[0]]
    } else if (type === 'pull') {
      exercises = [...getExercises(PULL_EXERCISES, equipment, exCount - 1), CORE_EXERCISES[1]]
    } else if (type === 'legs') {
      exercises = [...getExercises(LEGS_EXERCISES, equipment, exCount - 1), CORE_EXERCISES[2]]
    } else if (type === 'full') {
      const push = getExercises(PUSH_EXERCISES, equipment, 2)
      const pull = getExercises(PULL_EXERCISES, equipment, 2)
      const legs = getExercises(LEGS_EXERCISES, equipment, 2)
      exercises = [...push, ...pull, ...legs, CORE_EXERCISES[0]].slice(0, exCount + 1)
    } else if (type === 'upper') {
      const push = getExercises(PUSH_EXERCISES, equipment, 3)
      const pull = getExercises(PULL_EXERCISES, equipment, 3)
      exercises = [...push, ...pull].slice(0, exCount + 1)
    } else if (type === 'lower') {
      exercises = [...getExercises(LEGS_EXERCISES, equipment, exCount), CORE_EXERCISES[3]].slice(0, exCount + 1)
    } else if (type === 'cardio') {
      exercises = CARDIO_EXERCISES.slice(0, exCount)
    } else if (type === 'mobility') {
      exercises = MOBILITY_EXERCISES.slice(0, exCount + 1)
    }

    // For weight loss: add a cardio finisher
    if (goal === 'weight-loss' && type !== 'cardio') {
      exercises = [...exercises, CARDIO_EXERCISES[1]].slice(0, exCount + 2)
    }

    return {
      day: dayName,
      label: labelMap[type],
      color: colorMap[type],
      isRest: false,
      exercises,
    }
  }

  return activeSplits[days].map((type, i) => buildDay(type, WEEK[i]))
}

// ─── Progress Data ────────────────────────────────────────────────────────────

const INITIAL_WEIGHT = [196, 194, 192, 190, 188, 186, 185, 183]
const WEIGHT_LABELS  = ['8w ago', '7w ago', '6w ago', '5w ago', '4w ago', '3w ago', '2w ago', 'Now']

const INITIAL_PRS: PR[] = [
  { id: 1, lift: 'Bench Press',    value: '185 lbs', date: '2 weeks ago' },
  { id: 2, lift: 'Squat',          value: '275 lbs', date: '1 week ago'  },
  { id: 3, lift: 'Deadlift',       value: '335 lbs', date: '3 days ago'  },
  { id: 4, lift: 'Overhead Press', value: '115 lbs', date: '1 week ago'  },
]

// ─── Sub-components ───────────────────────────────────────────────────────────

function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-4 py-3">
      {[0, 1, 2].map(i => (
        <span
          key={i}
          className="w-2 h-2 rounded-full bg-orange-400"
          style={{ animation: `pulse-dot 1.2s ease-in-out infinite`, animationDelay: `${i * 0.2}s` }}
        />
      ))}
    </div>
  )
}

function ChatMessage({ msg }: { msg: Message }) {
  const isUser = msg.role === 'user'

  // Format bold **text** and newlines
  function formatText(text: string) {
    const lines = text.split('\n')
    return lines.map((line, li) => {
      const parts = line.split(/\*\*(.*?)\*\*/g)
      return (
        <span key={li}>
          {parts.map((part, pi) =>
            pi % 2 === 1
              ? <strong key={pi} className="text-white font-bold">{part}</strong>
              : <span key={pi}>{part}</span>
          )}
          {li < lines.length - 1 && <br />}
        </span>
      )
    })
  }

  return (
    <div className={`flex items-end gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      <div
        className="w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center text-sm font-bold"
        style={isUser
          ? { background: 'linear-gradient(135deg,#f97316,#ea580c)' }
          : { background: 'linear-gradient(135deg,#8b5cf6,#7c3aed)' }
        }
      >
        {isUser ? 'U' : '🤖'}
      </div>

      {/* Bubble */}
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${isUser ? 'rounded-br-sm' : 'rounded-bl-sm'}`}
        style={isUser
          ? { background: 'linear-gradient(135deg,#f97316,#ea580c)', color: '#fff' }
          : { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: '#d1d5db' }
        }
      >
        {formatText(msg.text)}
      </div>
    </div>
  )
}

function WeightChart({ data, labels }: { data: number[]; labels: string[] }) {
  const min = Math.min(...data) - 2
  const max = Math.max(...data) + 2
  const range = max - min
  const W = 560
  const H = 120
  const PAD = 8

  const pts = data.map((v, i) => ({
    x: PAD + (i / (data.length - 1)) * (W - PAD * 2),
    y: PAD + ((max - v) / range) * (H - PAD * 2),
  }))

  const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ')
  const areaD = `${pathD} L${pts[pts.length - 1].x},${H} L${pts[0].x},${H} Z`

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H + 24}`} className="w-full" style={{ minWidth: 280 }}>
        <defs>
          <linearGradient id="wgt-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#f97316" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map(t => {
          const y = PAD + t * (H - PAD * 2)
          return (
            <line key={t} x1={PAD} y1={y} x2={W - PAD} y2={y}
              stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          )
        })}
        {/* Area */}
        <path d={areaD} fill="url(#wgt-fill)" />
        {/* Line */}
        <path d={pathD} stroke="#f97316" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {/* Points */}
        {pts.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="5" fill="#050508" stroke="#f97316" strokeWidth="2.5" />
            {/* Labels */}
            <text x={p.x} y={H + 18} textAnchor="middle" fill="#6b7280" fontSize="10">
              {labels[i]}
            </text>
            {/* Value on hover area */}
            <title>{data[i]} lbs</title>
          </g>
        ))}
      </svg>
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function AICoachClient() {
  const [tab, setTab] = useState<Tab>('chat')

  // ── Chat state ──
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: 'ai',
      text: `**Welcome to your AI Coach!** 🏋️

I'm powered by sports science and here to help you reach your goals. Ask me anything — from training splits to nutrition timing to supplement stacks.

Try a quick prompt below, or type your own question.`,
    },
  ])
  const [input,     setInput]     = useState('')
  const [isTyping,  setIsTyping]  = useState(false)
  const nextMsgId   = useRef(1)
  const chatEnd     = useRef<HTMLDivElement>(null)
  const inputRef    = useRef<HTMLTextAreaElement>(null)

  // ── Planner state ──
  const [goal,      setGoal]      = useState<Goal>('muscle-gain')
  const [level,     setLevel]     = useState<Level>('intermediate')
  const [days,      setDays]      = useState<DayCount>(4)
  const [equipment, setEquipment] = useState<Equipment>('gym')
  const [plan,      setPlan]      = useState<DayPlan[] | null>(null)
  const [expandDay, setExpandDay] = useState<number | null>(0)

  // ── Progress state ──
  const [prs,       setPRs]       = useState<PR[]>(INITIAL_PRS)
  const [newLift,   setNewLift]   = useState('')
  const [newValue,  setNewValue]  = useState('')
  const [streak]                  = useState(7)

  useEffect(() => {
    chatEnd.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const sendMessage = useCallback((text: string) => {
    if (!text.trim() || isTyping) return

    const userMsg: Message = { id: nextMsgId.current++, role: 'user', text: text.trim() }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    const delay = 1200 + Math.random() * 800
    setTimeout(() => {
      const aiMsg: Message = {
        id: nextMsgId.current++,
        role: 'ai',
        text: getAIResponse(text),
      }
      setMessages(prev => [...prev, aiMsg])
      setIsTyping(false)
    }, delay)
  }, [isTyping])

  function handleKey(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage(input)
    }
  }

  function handleGenerate() {
    const generated = generatePlan(goal, level, days, equipment)
    setPlan(generated)
    setExpandDay(0)
  }

  function addPR() {
    if (!newLift.trim() || !newValue.trim()) return
    setPRs(prev => [
      { id: Date.now(), lift: newLift.trim(), value: newValue.trim(), date: 'Today' },
      ...prev,
    ])
    setNewLift('')
    setNewValue('')
  }

  function removePR(id: number) {
    setPRs(prev => prev.filter(p => p.id !== id))
  }

  const goalColor = GOAL_CFG[goal].color

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative pt-24 pb-10 lg:pt-32 lg:pb-14 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 70% 60% at 15% 50%, rgba(139,92,246,0.12) 0%, transparent 60%),
              radial-gradient(ellipse 50% 70% at 85% 15%, rgba(249,115,22,0.10) 0%, transparent 60%),
              radial-gradient(ellipse 40% 40% at 55% 85%, rgba(34,197,94,0.07) 0%, transparent 60%),
              #050508
            `,
          }}
        />
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
            style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.25)' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 pulse-dot" />
            <span className="text-violet-400 text-xs font-semibold tracking-widest uppercase">AI-Powered Coaching</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-4">
            Your Personal{' '}
            <span className="gradient-text">AI Coach</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mb-8">
            Science-backed fitness guidance, personalized workout plans, and progress tracking — all in one place.
          </p>

          {/* Stats */}
          <div className="flex items-center gap-8 flex-wrap">
            {[
              { value: '500+', label: 'Questions Answered' },
              { value: '50+',  label: 'Workout Templates'  },
              { value: '100%', label: 'Evidence-Based'     },
            ].map(s => (
              <div key={s.label} className="text-center">
                <p className="text-2xl font-black stat-number">{s.value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tab bar ── */}
      <div
        className="sticky z-30 border-b border-white/[0.06]"
        style={{ top: 'calc(var(--navbar-h, 64px))', background: 'rgba(5,5,8,0.92)', backdropFilter: 'blur(20px)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 py-2">
            {([
              { key: 'chat',     label: 'AI Chat',           icon: '💬' },
              { key: 'planner',  label: 'Workout Planner',   icon: '📋' },
              { key: 'progress', label: 'Progress Tracker',  icon: '📈' },
            ] as { key: Tab; label: string; icon: string }[]).map(t => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 whitespace-nowrap"
                style={tab === t.key
                  ? { background: 'rgba(249,115,22,0.15)', color: '#f97316', border: '1px solid rgba(249,115,22,0.35)' }
                  : { background: 'transparent', color: '#6b7280', border: '1px solid transparent' }
                }
              >
                <span>{t.icon}</span>
                <span className="hidden sm:inline">{t.label}</span>
                <span className="sm:hidden">{t.label.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ─────────────────────────── TAB: CHAT ─────────────────────────── */}
      {tab === 'chat' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6" style={{ height: 'calc(100vh - 280px)', minHeight: 520 }}>

            {/* ── Quick prompts sidebar ── */}
            <div className="lg:col-span-1 order-2 lg:order-1 flex flex-col gap-3">
              <div
                className="rounded-2xl p-4 flex-1"
                style={{ background: 'linear-gradient(135deg,#0c0c18,#10101e)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Quick Prompts</p>
                <div className="space-y-2">
                  {QUICK_PROMPTS.map(q => (
                    <button
                      key={q.text}
                      onClick={() => sendMessage(q.text)}
                      disabled={isTyping}
                      className="w-full flex items-start gap-2.5 px-3 py-2.5 rounded-xl text-left text-xs text-gray-400 hover:text-white transition-all duration-200 disabled:opacity-40"
                      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}
                    >
                      <span className="text-base flex-shrink-0 leading-tight mt-0.5">{q.emoji}</span>
                      <span className="leading-relaxed">{q.text}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Chat window ── */}
            <div className="lg:col-span-3 order-1 lg:order-2 flex flex-col" style={{ minHeight: 480 }}>
              <div
                className="flex-1 rounded-2xl flex flex-col overflow-hidden"
                style={{ background: 'linear-gradient(135deg,#0c0c18,#10101e)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                {/* Header */}
                <div
                  className="flex items-center gap-3 px-5 py-4 border-b border-white/[0.05] flex-shrink-0"
                  style={{ background: 'rgba(139,92,246,0.06)' }}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg,#8b5cf6,#7c3aed)' }}
                  >
                    🤖
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">GymHub AI Coach</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 pulse-dot" />
                      <span className="text-green-400 text-xs">Online — responds instantly</span>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4 no-scrollbar">
                  {messages.map(msg => (
                    <ChatMessage key={msg.id} msg={msg} />
                  ))}
                  {isTyping && (
                    <div className="flex items-end gap-3">
                      <div
                        className="w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center"
                        style={{ background: 'linear-gradient(135deg,#8b5cf6,#7c3aed)' }}
                      >
                        🤖
                      </div>
                      <div
                        className="rounded-2xl rounded-bl-sm"
                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                      >
                        <TypingDots />
                      </div>
                    </div>
                  )}
                  <div ref={chatEnd} />
                </div>

                {/* Input */}
                <div className="flex-shrink-0 p-4 border-t border-white/[0.05]">
                  <div
                    className="flex items-end gap-3 rounded-xl px-4 py-3"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                  >
                    <textarea
                      ref={inputRef}
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      onKeyDown={handleKey}
                      placeholder="Ask your coach anything… (Enter to send, Shift+Enter for newline)"
                      rows={1}
                      disabled={isTyping}
                      className="flex-1 bg-transparent text-white placeholder-gray-600 text-sm resize-none outline-none leading-relaxed"
                      style={{ maxHeight: 120 }}
                      onInput={e => {
                        const el = e.currentTarget
                        el.style.height = 'auto'
                        el.style.height = `${Math.min(el.scrollHeight, 120)}px`
                      }}
                    />
                    <button
                      onClick={() => sendMessage(input)}
                      disabled={!input.trim() || isTyping}
                      className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 disabled:opacity-40"
                      style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)' }}
                    >
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </button>
                  </div>
                  <p className="text-center text-gray-600 text-[10px] mt-2">
                    AI responses are for educational purposes only. Consult a professional for medical advice.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─────────────────────────── TAB: PLANNER ─────────────────────────── */}
      {tab === 'planner' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* ── Config panel ── */}
            <div className="space-y-6">

              {/* Goal cards */}
              <div>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Your Goal</p>
                <div className="grid grid-cols-2 gap-3">
                  {(Object.entries(GOAL_CFG) as [Goal, typeof GOAL_CFG[Goal]][]).map(([key, cfg]) => (
                    <button
                      key={key}
                      onClick={() => setGoal(key)}
                      className="flex flex-col items-start p-4 rounded-2xl text-left transition-all duration-200 hover:-translate-y-0.5"
                      style={goal === key
                        ? { background: `${cfg.color}18`, border: `1px solid ${cfg.color}50`, boxShadow: `0 0 20px ${cfg.color}20` }
                        : { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }
                      }
                    >
                      <span className="text-2xl mb-2">{cfg.emoji}</span>
                      <p className="text-white text-sm font-bold leading-tight">{cfg.label}</p>
                      <p className="text-[11px] text-gray-500 mt-0.5 leading-snug">{cfg.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Level */}
              <div>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Experience Level</p>
                <div className="flex gap-2">
                  {(['beginner', 'intermediate', 'advanced'] as Level[]).map(l => (
                    <button
                      key={l}
                      onClick={() => setLevel(l)}
                      className="flex-1 py-2.5 rounded-xl text-xs font-semibold capitalize transition-all duration-200"
                      style={level === l
                        ? { background: 'rgba(249,115,22,0.2)', color: '#f97316', border: '1px solid rgba(249,115,22,0.4)' }
                        : { background: 'rgba(255,255,255,0.04)', color: '#9ca3af', border: '1px solid rgba(255,255,255,0.07)' }
                      }
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>

              {/* Days */}
              <div>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Days per Week</p>
                <div className="flex gap-2">
                  {([3, 4, 5, 6] as DayCount[]).map(d => (
                    <button
                      key={d}
                      onClick={() => setDays(d)}
                      className="flex-1 py-2.5 rounded-xl text-sm font-bold transition-all duration-200"
                      style={days === d
                        ? { background: 'rgba(249,115,22,0.2)', color: '#f97316', border: '1px solid rgba(249,115,22,0.4)' }
                        : { background: 'rgba(255,255,255,0.04)', color: '#9ca3af', border: '1px solid rgba(255,255,255,0.07)' }
                      }
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              {/* Equipment */}
              <div>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Equipment Available</p>
                <div className="space-y-2">
                  {([
                    { key: 'home',      label: 'Home / No Equipment', desc: 'Bodyweight only' },
                    { key: 'dumbbells', label: 'Dumbbells',           desc: 'Dumbbells + bodyweight' },
                    { key: 'gym',       label: 'Full Gym',            desc: 'All equipment available' },
                  ] as { key: Equipment; label: string; desc: string }[]).map(e => (
                    <button
                      key={e.key}
                      onClick={() => setEquipment(e.key)}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200"
                      style={equipment === e.key
                        ? { background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.4)' }
                        : { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }
                      }
                    >
                      <div
                        className="w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center"
                        style={equipment === e.key
                          ? { borderColor: '#f97316', background: '#f97316' }
                          : { borderColor: 'rgba(255,255,255,0.2)', background: 'transparent' }
                        }
                      >
                        {equipment === e.key && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </div>
                      <div>
                        <p className="text-white text-sm font-semibold">{e.label}</p>
                        <p className="text-gray-500 text-xs">{e.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Generate */}
              <button
                onClick={handleGenerate}
                className="w-full py-4 rounded-2xl text-white font-black text-sm tracking-wide transition-all duration-200 hover:-translate-y-0.5 btn-primary"
              >
                Generate My Plan ✨
              </button>
            </div>

            {/* ── Plan output ── */}
            <div className="lg:col-span-2">
              {!plan ? (
                <div
                  className="h-full rounded-2xl flex flex-col items-center justify-center py-20 text-center"
                  style={{ background: 'linear-gradient(135deg,#0c0c18,#10101e)', border: '1px solid rgba(255,255,255,0.06)', minHeight: 400 }}
                >
                  <div
                    className="w-20 h-20 rounded-3xl flex items-center justify-center text-4xl mb-5"
                    style={{ background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.2)' }}
                  >
                    📋
                  </div>
                  <h3 className="text-white font-black text-lg mb-2">Ready to Build Your Plan</h3>
                  <p className="text-gray-500 text-sm max-w-xs">
                    Select your goal, level, training days, and equipment, then click Generate.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {/* Plan header */}
                  <div
                    className="rounded-2xl p-5 flex items-center justify-between"
                    style={{ background: `${GOAL_CFG[goal].color}12`, border: `1px solid ${GOAL_CFG[goal].color}30` }}
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-2xl">{GOAL_CFG[goal].emoji}</span>
                        <h3 className="text-white font-black">{GOAL_CFG[goal].label} Plan</h3>
                      </div>
                      <p className="text-gray-400 text-sm capitalize">
                        {level} · {days} days/week · {equipment === 'home' ? 'Bodyweight' : equipment === 'dumbbells' ? 'Dumbbells' : 'Full Gym'}
                      </p>
                    </div>
                    <button
                      onClick={() => setPlan(null)}
                      className="text-gray-600 hover:text-gray-400 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  {/* Day cards */}
                  {plan.map((day, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl overflow-hidden"
                      style={{
                        background: 'linear-gradient(135deg,#0c0c18,#10101e)',
                        border: `1px solid ${expandDay === idx ? `${day.color}40` : 'rgba(255,255,255,0.06)'}`,
                        boxShadow: expandDay === idx ? `0 0 24px ${day.color}10` : 'none',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {/* Day header */}
                      <button
                        onClick={() => setExpandDay(expandDay === idx ? null : idx)}
                        className="w-full flex items-center gap-4 px-5 py-4 text-left"
                      >
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black flex-shrink-0"
                          style={{ background: day.isRest ? 'rgba(107,114,128,0.15)' : `${day.color}18`, color: day.color }}
                        >
                          {day.isRest ? '💤' : `D${idx + 1}`}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-white font-bold text-sm">{day.day}</p>
                          <p className="text-gray-500 text-xs truncate">{day.label}</p>
                        </div>
                        {!day.isRest && (
                          <span className="text-xs font-semibold px-2 py-1 rounded-lg flex-shrink-0"
                            style={{ background: `${day.color}18`, color: day.color }}>
                            {day.exercises.length} exercises
                          </span>
                        )}
                        {!day.isRest && (
                          <svg
                            className="w-4 h-4 text-gray-600 flex-shrink-0 transition-transform duration-200"
                            style={{ transform: expandDay === idx ? 'rotate(180deg)' : 'none' }}
                            fill="none" stroke="currentColor" viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        )}
                      </button>

                      {/* Exercise table */}
                      {expandDay === idx && !day.isRest && (
                        <div className="border-t border-white/[0.05]">
                          {/* Table header */}
                          <div className="grid grid-cols-[1fr_auto_auto_auto] gap-4 px-5 py-2.5 border-b border-white/[0.04]"
                            style={{ background: `${day.color}06` }}>
                            <span className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">Exercise</span>
                            <span className="text-[10px] font-bold text-gray-600 uppercase tracking-wider text-center w-10">Sets</span>
                            <span className="text-[10px] font-bold text-gray-600 uppercase tracking-wider text-center w-16">Reps</span>
                            <span className="text-[10px] font-bold text-gray-600 uppercase tracking-wider text-center w-14">Rest</span>
                          </div>
                          {day.exercises.map((ex, ei) => (
                            <div key={ei} className={`grid grid-cols-[1fr_auto_auto_auto] gap-4 px-5 py-3 ${ei < day.exercises.length - 1 ? 'border-b border-white/[0.03]' : ''} hover:bg-white/[0.02] transition-colors`}>
                              <div>
                                <p className="text-white text-sm font-semibold">{ex.name}</p>
                                {ex.tip && <p className="text-gray-600 text-[10px] mt-0.5 leading-tight">💡 {ex.tip}</p>}
                              </div>
                              <div className="w-10 text-center">
                                <span className="text-sm font-black" style={{ color: day.color }}>{ex.sets}</span>
                              </div>
                              <div className="w-16 text-center">
                                <span className="text-gray-300 text-xs font-semibold">{ex.reps}</span>
                              </div>
                              <div className="w-14 text-center">
                                <span className="text-gray-500 text-xs">{ex.rest}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Rest day content */}
                      {expandDay === idx && day.isRest && (
                        <div className="border-t border-white/[0.05] px-5 py-4">
                          <p className="text-gray-400 text-sm mb-3">Recovery recommendations:</p>
                          <ul className="space-y-2">
                            {['20–30 min easy walk or light swim', 'Foam rolling / mobility work (10–15 min)', 'Prioritize 8 hours sleep tonight', 'Hydrate: aim for 2.5–3 litres of water', 'Optional: sauna or cold exposure for recovery'].map(tip => (
                              <li key={tip} className="flex items-center gap-2 text-xs text-gray-500">
                                <span className="w-1.5 h-1.5 rounded-full bg-gray-600 flex-shrink-0" />
                                {tip}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ─────────────────────────── TAB: PROGRESS ─────────────────────────── */}
      {tab === 'progress' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

          {/* ── Stats row ── */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { emoji: '🔥', label: 'Current Streak',   value: `${streak} days`,  color: '#f97316', sub: 'Keep it up!'          },
              { emoji: '💪', label: 'Total Workouts',   value: '42',              color: '#22c55e', sub: 'This month: 18'        },
              { emoji: '⚖️', label: 'Weight Change',   value: '−13 lbs',         color: '#3b82f6', sub: 'Last 8 weeks'          },
              { emoji: '🏆', label: 'PRs Set',          value: `${prs.length}`,   color: '#f59e0b', sub: 'All-time personal bests' },
            ].map(s => (
              <div
                key={s.label}
                className="rounded-2xl p-5"
                style={{ background: 'linear-gradient(135deg,#0c0c18,#10101e)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
                    style={{ background: `${s.color}18`, border: `1px solid ${s.color}25` }}>
                    {s.emoji}
                  </div>
                </div>
                <p className="text-2xl font-black text-white mb-0.5">{s.value}</p>
                <p className="text-xs text-gray-500">{s.label}</p>
                <p className="text-[10px] mt-1" style={{ color: s.color }}>{s.sub}</p>
              </div>
            ))}
          </div>

          {/* ── Bottom grid ── */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Weight chart */}
            <div
              className="lg:col-span-2 rounded-2xl p-6"
              style={{ background: 'linear-gradient(135deg,#0c0c18,#10101e)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-white font-bold">Bodyweight</h3>
                  <p className="text-gray-500 text-xs mt-0.5">Last 8 weeks · lbs</p>
                </div>
                <div className="text-right">
                  <p className="text-white text-2xl font-black">{INITIAL_WEIGHT[INITIAL_WEIGHT.length - 1]} <span className="text-sm text-gray-500 font-medium">lbs</span></p>
                  <p className="text-green-400 text-xs">↓ {INITIAL_WEIGHT[0] - INITIAL_WEIGHT[INITIAL_WEIGHT.length - 1]} lbs total</p>
                </div>
              </div>
              <WeightChart data={INITIAL_WEIGHT} labels={WEIGHT_LABELS} />

              {/* Streak calendar strip */}
              <div className="mt-6 pt-5 border-t border-white/[0.05]">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">This Week</p>
                <div className="flex gap-2">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => {
                    const done   = i < streak
                    const today  = i === 6
                    return (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                        <span className="text-[10px] text-gray-600 font-medium">{d}</span>
                        <div
                          className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold transition-all"
                          style={done
                            ? { background: 'linear-gradient(135deg,#f97316,#ea580c)', color: '#fff', boxShadow: today ? '0 0 12px rgba(249,115,22,0.5)' : 'none' }
                            : { background: 'rgba(255,255,255,0.05)', color: '#4b5563' }
                          }
                        >
                          {done ? '✓' : '·'}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* PR Tracker */}
            <div
              className="rounded-2xl p-5 flex flex-col"
              style={{ background: 'linear-gradient(135deg,#0c0c18,#10101e)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                  style={{ background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.2)' }}>
                  🏆
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">Personal Records</h3>
                  <p className="text-gray-500 text-xs">{prs.length} PRs logged</p>
                </div>
              </div>

              {/* PR List */}
              <div className="flex-1 space-y-2 mb-4">
                {prs.map(pr => (
                  <div
                    key={pr.id}
                    className="flex items-center gap-3 px-3 py-3 rounded-xl group"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-semibold truncate">{pr.lift}</p>
                      <p className="text-gray-500 text-xs">{pr.date}</p>
                    </div>
                    <span className="text-sm font-black" style={{ color: '#f59e0b' }}>{pr.value}</span>
                    <button
                      onClick={() => removePR(pr.id)}
                      className="opacity-0 group-hover:opacity-100 text-gray-600 hover:text-red-400 transition-all ml-1"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ))}
                {prs.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-gray-600 text-sm">No PRs yet — go smash one!</p>
                  </div>
                )}
              </div>

              {/* Add PR */}
              <div className="border-t border-white/[0.05] pt-4 space-y-2">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Log a PR</p>
                <input
                  value={newLift}
                  onChange={e => setNewLift(e.target.value)}
                  placeholder="Exercise (e.g. Bench Press)"
                  className="w-full bg-white/[0.04] border border-white/[0.08] text-white placeholder-gray-600 text-sm px-3 py-2.5 rounded-xl outline-none focus:border-white/20 transition-colors"
                />
                <div className="flex gap-2">
                  <input
                    value={newValue}
                    onChange={e => setNewValue(e.target.value)}
                    placeholder="Weight / Time (e.g. 225 lbs)"
                    className="flex-1 bg-white/[0.04] border border-white/[0.08] text-white placeholder-gray-600 text-sm px-3 py-2.5 rounded-xl outline-none focus:border-white/20 transition-colors"
                    onKeyDown={e => e.key === 'Enter' && addPR()}
                  />
                  <button
                    onClick={addPR}
                    disabled={!newLift.trim() || !newValue.trim()}
                    className="px-4 py-2.5 rounded-xl text-white font-bold text-sm transition-all duration-200 disabled:opacity-40"
                    style={{ background: 'linear-gradient(135deg,#f59e0b,#d97706)' }}
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ── Workout Activity Log ── */}
          <div
            className="rounded-2xl p-6"
            style={{ background: 'linear-gradient(135deg,#0c0c18,#10101e)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <h3 className="text-white font-bold mb-5">Recent Activity</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { day: 'Today',     workout: 'Push Day',      cal: 520, duration: '58 min', color: '#f97316' },
                { day: 'Yesterday', workout: 'Pull Day',      cal: 490, duration: '52 min', color: '#8b5cf6' },
                { day: '2 days ago',workout: 'Leg Day',       cal: 610, duration: '65 min', color: '#22c55e' },
                { day: '4 days ago',workout: 'Push Day',      cal: 510, duration: '55 min', color: '#f97316' },
                { day: '5 days ago',workout: 'Full Body',     cal: 570, duration: '70 min', color: '#3b82f6' },
                { day: '6 days ago',workout: 'HIIT Cardio',   cal: 430, duration: '35 min', color: '#f43f5e' },
              ].map(w => (
                <div
                  key={w.day}
                  className="flex items-center gap-4 px-4 py-3.5 rounded-xl"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center font-black text-sm"
                    style={{ background: `${w.color}18`, color: w.color }}
                  >
                    💪
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-semibold">{w.workout}</p>
                    <p className="text-gray-500 text-xs">{w.day} · {w.duration}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-white text-sm font-bold">{w.cal}</p>
                    <p className="text-gray-600 text-[10px]">kcal</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
