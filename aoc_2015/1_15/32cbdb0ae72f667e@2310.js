function _1(md){return(
md`# AOC 2015 (1-15)`
)}

function _2(md){return(
md`[Visit AOC](https://adventofcode.com/2015/)`
)}

function _3(md){return(
md`## Day 1`
)}

async function _day_1_input(FileAttachment)
{
  const data = await FileAttachment("day_1.txt").text()
  return Array.from(data)
}


function _5(md){return(
md`### Part 1`
)}

function _6(day_1_input){return(
day_1_input.reduce((acc_val, next_val, ind) => {
  if (next_val === '(') {
    return acc_val + 1
  } else if (next_val === ')') {
    return acc_val - 1
  } else {
    return `Bad value ${next_val} at ${ind}, where total is ${acc_val}.`
  }
}, 0)
)}

function _7(md){return(
md`### Part 2`
)}

function _floor_tracker(day_1_input){return(
day_1_input.reduce((acc_val, next_val, ind) => {
  if (next_val === '(') {
    return acc_val.concat([acc_val[acc_val.length-1]+1])
  } else if (next_val === ')') {
    return acc_val.concat([acc_val[acc_val.length-1]-1])
  } else {
    return `Bad value ${next_val} at ${ind}, where total is ${acc_val}.`
  }
}, [0])
)}

function _9(floor_tracker){return(
floor_tracker.findIndex(d => (d===-1))
)}

function _10(md){return(
md`## Day 2`
)}

async function _day_2_input(FileAttachment)
{
  const data = await FileAttachment("day_2.txt").text()
  const parsed = data.split("\r\n").map((d) => d.split("x"))
  //parsed.pop()
  return parsed
}


function _12(md){return(
md`### Part 1`
)}

function _total_paper(day_2_input)
{
  function calculate_surface_area(dims) {
    const l_w = 2 * Number(dims[0]) * Number(dims[1])
    const w_h = 2 * Number(dims[1]) * Number(dims[2])
    const l_h = 2 * Number(dims[0]) * Number(dims[2])
    return l_w + w_h + l_h
  }
  
  var wrapping = day_2_input.map((d) => calculate_surface_area(d)).reduce((prev, curr) => prev + curr, 0)
  var extra = day_2_input.map((d) => d.map((v) => Number(v)).sort((a, b) => a-b).slice(0, 2).reduce((prev, curr) => prev*curr)).reduce((prev, curr) => prev + curr, 0)
  
  return wrapping + extra
}


function _14(md){return(
md`### Part 2`
)}

function _total_ribbon(day_2_input)
{
  function calculate_ribbon_length(dims) {
    const wrap_sides = dims.map((d) => Number(d)).sort((a, b) => a - b).slice(0, 2).map((d) => 2*d).reduce((p, c) => p + c, 0)
    const bow = dims.map((d) => Number(d)).reduce((p, c) => p*c)
    return bow + wrap_sides
  }

  return day_2_input.map((d) => calculate_ribbon_length(d)).reduce((p, c) => p + c, 0)
}


function _16(md){return(
md`## Day 3`
)}

async function _day_3_input(FileAttachment)
{
  const data = await FileAttachment("day_3.txt").text()
  const parsed = Array.from(data)
  //parsed.pop()
  return parsed
}


function _18(md){return(
md`### Part 1`
)}

function _houses(day_3_input)
{
  const pos = [0,0]
  var route = []
  for (let i = 0; i < day_3_input.length; i++) {
    if (i === 0) {
      route.push(pos)
    }
    var last_pos = route.at(-1)
    if (day_3_input[i] === "^") {
      var new_pos = [last_pos[0], last_pos[1]+1] 
    } else if (day_3_input[i] === ">") {
      var new_pos = [last_pos[0]+1, last_pos[1]] 
    } else if (day_3_input[i] === "<") {
      var new_pos = [last_pos[0]-1, last_pos[1]] 
    } else if (day_3_input[i] === "v") {
      var new_pos = [last_pos[0], last_pos[1]-1] 
    } else {
      var new_pos = "ERROR"
    }
    route.push(new_pos)
  }

  const json_unique = new Set(route.map(JSON.stringify))
  const unique_houses = Array.from(json_unique).map(JSON.parse)
  return unique_houses.length
}


function _20(md){return(
md`### Part 2`
)}

function _santa_houses(day_3_input)
{
  var santa_route = [[0,0]]
  
  // Santa Processing
  for (let i = 0; i < day_3_input.length-1; i = i+2) {
    var last_pos = santa_route.at(-1)
    if (day_3_input[i] === "^") {
      var new_pos = [last_pos[0], last_pos[1]+1] 
    } else if (day_3_input[i] === ">") {
      var new_pos = [last_pos[0]+1, last_pos[1]] 
    } else if (day_3_input[i] === "<") {
      var new_pos = [last_pos[0]-1, last_pos[1]] 
    } else if (day_3_input[i] === "v") {
      var new_pos = [last_pos[0], last_pos[1]-1] 
    } else {
      var new_pos = "ERROR"
    }
    santa_route.push(new_pos)
  }
  
  return santa_route
}


function _robo_houses(day_3_input)
{
  var robo_route = [[0,0]]
  
  // Robo Processing
  for (let i = 1; i < day_3_input.length; i = i+2) {
    var last_pos = robo_route.at(-1)
    if (day_3_input[i] === "^") {
      var new_pos = [last_pos[0], last_pos[1]+1] 
    } else if (day_3_input[i] === ">") {
      var new_pos = [last_pos[0]+1, last_pos[1]] 
    } else if (day_3_input[i] === "<") {
      var new_pos = [last_pos[0]-1, last_pos[1]] 
    } else if (day_3_input[i] === "v") {
      var new_pos = [last_pos[0], last_pos[1]-1] 
    } else {
      var new_pos = "ERROR"
    }
    robo_route.push(new_pos)
  }

  return robo_route
}


function _unique_houses(santa_houses,robo_houses)
{

  const all_houses = santa_houses.concat(robo_houses) 
  const json_unique = new Set(all_houses.map(JSON.stringify))
  const unique_houses = Array.from(json_unique).map(JSON.parse)
  return unique_houses.length
}


function _24(md){return(
md`## Day 4`
)}

function _day_4_input()
{
  return "bgvyzdsv"
}


function _26(md){return(
md`### Part 1`
)}

function _hash_num()
{
  /*
  var success = []
  for (var i = 0; i < 1000000; i++) {
    if (MD5(day_4_input + i.toString()).substring(0,5) === '00000') {
      success.push(i)
    }
  }
  return Math.min(...success)
  */
  return 254575
}


function _28(md){return(
md`### Part 2`
)}

function _hash_num_longer()
{
  /*
  var success = []
  for (var i = 0; i < 10000000; i++) {
    if (MD5(day_4_input + i.toString()).substring(0,6) === '000000') {
      success.push(i)
    }
  }
  return Math.min(...success)
  */
  return 1038736
}


function _30(md){return(
md`## Day 5`
)}

async function _day_5_input(FileAttachment)
{
  const data = await FileAttachment("day_5.txt").text()
  const parsed = data.split("\r\n")
  return parsed
}


function _32(md){return(
md`### Part 1`
)}

function _nice_strings(day_5_input)
{
  function check_vowel(string) {
    const vowels = new RegExp("([aeiou])", "g")
    return string.match(vowels)
  }

  function check_double(string) {
    const double = new RegExp("(.)\\1{1}", "g")
    return string.match(double)
  }

  function check_naughty(string) {
    const naughty = new RegExp("(ab)|(cd)|(pq)|(xy)", "g")
    return string.match(naughty)
  }

  const vowels = day_5_input.map((d) => check_vowel(d))
  const doubles = day_5_input.map((d) => check_double(d))
  const naughty = day_5_input.map((d) => check_naughty(d))

  var nice = []
  
  for (var i = 0; i < day_5_input.length; i++) {
    if (vowels[i] !== null && vowels[i].length > 2 &&
        doubles[i] !== null && 
        naughty[i] === null) {
      nice.push(day_5_input[i])
    }
  }

  return nice.length
  
}


function _34(md){return(
md`### Part 2`
)}

function _really_nice_strings(day_5_input)
{
  function check_double(string) {
    const pairs = string.match(new RegExp("([a-z][a-z]).*\\1", "g"))
    return pairs
  }

  function check_skip(string) {
    const skip = string.match(new RegExp(".?([a-z])[a-z]\\1.?", "g"))
    return skip ? true : false
  }

  const doubles = day_5_input.map((d) => check_double(d))
  const skips = day_5_input.map((d) => check_skip(d))
  const all_checks = []
  for (var i = 0; i < doubles.length; i++) {
    if (doubles[i] && skips[i]) {
      all_checks.push(true)
    } else {
      all_checks.push(false)
    }
  }
  
  return all_checks.filter(v => v === true).length // ugh misread question for so long
  
}


function _36(md){return(
md`## Day 6`
)}

async function _day_6_input(FileAttachment)
{
  const raw = await FileAttachment("day_6.txt").text()
  const parsed = raw.split("\n")
  parsed.pop()
  const split_text = parsed.map(d => [d.match(/toggle|on|off/g), d.match(/([0-9]{1,3},[0-9]{1,3})/g)].flat()) 
  return split_text
}


function _38(md){return(
md`### Part 1`
)}

function _lights_on(day_6_input,d3)
{
  var light_array = new Array(1000).fill(new Array(1000).fill(0))

  function value_control(d, index, array, coords) {
    if (index >= coords[1][1] && index <= coords[2][1]) {
      if (coords[0] === "on") {
        return 1
      } else if (coords[0] === "off") {
        return 0
      } else if (coords[0] === "toggle") {
        return Math.abs(d-1)
      } else {
        return NaN
      }
    } else {
      return d
    }
  }
  
  function row_control(d, index, array, coords) {
    if (index >= coords[1][0] && index <= coords[2][0]) {
      const new_array = d.map((d2, index2, array2) => value_control(d2, index2, array2, coords))
      return new_array
    } else {
      return d
    }
  }
  
  function change_lights(instructions, light_array) {
    const coords = [instructions[1].split(","), instructions[2].split(",")]
    const clean_inst = [instructions[0], coords[0].map(d => +d), coords[1].map(d => +d)]
    light_array = light_array.map((d, index, array) => row_control(d, index, array, clean_inst))
    return light_array
  }

  const toggled = day_6_input.reduce((prev, next) => change_lights(next, prev), light_array)
  
  return d3.sum(toggled.map(d => d3.sum(d)))
}


function _40(md){return(
md`### Part 2`
)}

function _translated_lights_on(day_6_input,d3)
{
  var light_array = new Array(1000).fill(new Array(1000).fill(0))

  function value_control(d, index, array, coords) {
    if (index >= coords[1][1] && index <= coords[2][1]) {
      if (coords[0] === "on") {
        return d + 1
      } else if (coords[0] === "off") {
        if (d === 0) {
          return 0
        } else {
          return d - 1
        }
      } else if (coords[0] === "toggle") {
        return d + 2
      }
    } else {
      return d
    }
  }
  
  function row_control(d, index, array, coords) {
    if (index >= coords[1][0] && index <= coords[2][0]) {
      const new_array = d.map((d2, index2, array2) => value_control(d2, index2, array2, coords))
      return new_array
    } else {
      return d
    }
  }
  
  function change_lights(instructions, light_array) {
    const coords = [instructions[1].split(","), instructions[2].split(",")]
    const clean_inst = [instructions[0], coords[0].map(d => +d), coords[1].map(d => +d)]
    light_array = light_array.map((d, index, array) => row_control(d, index, array, clean_inst))
    return light_array
  }

  const toggled = day_6_input.reduce((prev, next) => change_lights(next, prev), light_array)
  
  return d3.sum(toggled.map(d => d3.sum(d)))
}


function _42(md){return(
md`## Day 7`
)}

function _sample_7()
{
  return "123 -> x\n456 -> y\nx AND y -> d\nx OR y -> e\nx LSHIFT 2 -> f\ny RSHIFT 2 -> g\nNOT x -> h\nNOT y -> i\ni -> z\n1 AND x -> y\n"
}


async function _day_7_input(FileAttachment,extract_wire_pieces)
{
  // const raw = sample_7
  const raw = await FileAttachment("day_7.txt").text()
  const parsed = raw.split("\n")
  parsed.pop()
  
  return parsed.map(d => extract_wire_pieces(d))
}


function _45(md){return(
md`### Part 1`
)}

function _final_signal(day_7_input,process_signal_steps)
{
  const assignment_ops = day_7_input.filter(instruction => instruction.operation == null)
  const all_others = day_7_input.filter(d => d.operation != null)
  const wire_vals = new Object()
  assignment_ops.forEach(d => {
    wire_vals[d.store] = +d.wire_2
  })

  all_others.map(d => d.req = [d.wire_1, d.wire_2].filter(list => list != null))
  
  return process_signal_steps(wire_vals, all_others)[0]
}


function _47(final_signal){return(
final_signal.a
)}

function _48(md){return(
md`### Part 2`
)}

async function _copy_a_to_b_signal(extract_wire_pieces,process_signal_steps,final_signal,FileAttachment,day_7_input)
{
  const copy_instruction = [extract_wire_pieces("a -> b")]
  copy_instruction.map(d => d.req = [d.wire_1, d.wire_2].filter(list => list != null))
  const edited_vals = process_signal_steps(final_signal, copy_instruction, false)[0]

  // cheating and pasting store command at end of instructions so it overrides the previous assignment
  const raw = await FileAttachment("day_7.txt").text()
  const new_instruc = raw + edited_vals.b + " -> b\n"
  const parsed = new_instruc.split("\n")
  parsed.pop()
  const instruc = parsed.map(d => extract_wire_pieces(d))
  
  const assignment_ops = instruc.filter(instruction => instruction.operation == null)
  const all_others = day_7_input.filter(d => d.operation != null)
  const wire_vals = new Object()
  assignment_ops.forEach(d => {
    wire_vals[d.store] = +d.wire_2
  })

  all_others.map(d => d.req = [d.wire_1, d.wire_2].filter(list => list != null))
  
  return process_signal_steps(wire_vals, all_others, false)[0].a
  
}


function _50(md){return(
md`## Day 8`
)}

function _sample_8()
{
  return String.raw`""
"abc"
"aaa\"aaa"
"\x27"
`
}


async function _day_8_input(FileAttachment)
{
  const raw = await FileAttachment("day_8.txt").text()
  const parsed = raw.split("\r\n")
  parsed.pop()
  return parsed
}


function _53(md){return(
md`### Part 1`
)}

function _matchsticks_1(day_8_input)
{
  return day_8_input.reduce((acc, nxt) => acc + (nxt.length - eval(nxt).length), 0)
}


function _55(md){return(
md`### Part 2`
)}

function _matchsticks_2(day_8_input)
{
  return day_8_input.reduce((acc, nxt) => acc + (JSON.stringify(nxt).length - nxt.length), 0)
}


function _57(md){return(
md`## Day 9`
)}

function _sample_9()
{
  return `London to Dublin = 464\nLondon to Belfast = 518\nDublin to Belfast = 141\n`
}


async function _day_9_input(FileAttachment)
{
  const raw = await FileAttachment("day_9.txt").text()
  const parsed = raw.split("\n")
  return parsed
}


function _60(md){return(
md`### Part 1`
)}

function _all_in_single_night_dists(day_9_input,get_permutations)
{
  // init object
  const all_locs = {
    locs: new Set(),
    dists: new Map()
  }

  // fill object from input
  const parsed_locs = day_9_input.reduce(({dists, locs}, line) => {
    const [, from, to, dist] = line.match(/(.+) to (.+) = (\d+)/)
    dists.set(from,(dists.get(from) || new Map()).set(to, +dist))
    dists.set(to,(dists.get(to) || new Map()).set(from, +dist))
    locs.add(from)
    locs.add(to)
    return {dists, locs} 
  }, all_locs)

  const loc_perms = get_permutations([...all_locs.locs])
  let all_dists = []
  for (const [first, ...rest] of loc_perms) {
    const distance = rest.reduce(
      ([distance, previous], next) => {
        return [
          distance + all_locs.dists.get(previous).get(next),
          next
        ]
    }, [0, first])
    all_dists.push(distance[0])
  }
  
  return all_dists
}


function _62(all_in_single_night_dists){return(
Math.min(...all_in_single_night_dists)
)}

function _63(md){return(
md`### Part 2`
)}

function _64(all_in_single_night_dists){return(
Math.max(...all_in_single_night_dists)
)}

function _65(md){return(
md`## Day 10`
)}

function _sample_10()
{
  return 111221
}


function _day_10_input(){return(
1113122113
)}

function _68(md){return(
md`### Part 1`
)}

function _elves_look_elves_say_1(day_10_input,process_look_and_say)
{  
  // make function to do like accumulate in R's purrr
  function repeat_n(init, func, times) {
    let acc = init
    while (times--) acc = func(acc)
    return acc
  }
  const result = repeat_n(day_10_input, process_look_and_say, 40)
  return [result.length, result]
}


function _70(md){return(
md`### Part 2`
)}

function _elves_look_elves_say_2(elves_look_elves_say_1,process_look_and_say)
{
  function repeat_n(init, func, times) {
    let acc = init
    while (times--) acc = func(acc)
    return acc
  }
  return repeat_n(elves_look_elves_say_1[1], process_look_and_say, 10).length
}


function _72(md){return(
md`## Day 11`
)}

function _day_11_input()
{
  return "vzbxkghb"
}


function _74(md){return(
md`### Part 1`
)}

function _corporate_next_password_1(corporate_next_valid_password,day_11_input)
{
  return corporate_next_valid_password(day_11_input)
}


function _76(md){return(
md`### Part 2`
)}

function _corporate_next_password_2(corporate_next_valid_password,corporate_next_password_1)
{
  return corporate_next_valid_password(corporate_next_password_1)
}


function _78(md){return(
md`## Day 12`
)}

async function _day_12_input(FileAttachment)
{
  const raw = await FileAttachment("day_12.txt").json()
  return raw
}


function _80(md){return(
md`### Part 1`
)}

function _jsabacusframework_1(flatten,day_12_input)
{
  const input_flat = flatten(day_12_input)
  return Object.values(input_flat).filter(d => typeof d === "number").reduce((acc, nxt) => acc + nxt, 0)
}


function _82(md){return(
md`### Part 2`
)}

function _jsabacusframework_2(flatten_with_skips,day_12_input)
{
  return Object.values(flatten_with_skips(day_12_input, "", ".", "red")).filter(d => typeof d === "number").reduce((acc, nxt) => acc + nxt, 0)
}


function _84(md){return(
md`## Day 13`
)}

function _sample_13()
{
  return `Alice would gain 54 happiness units by sitting next to Bob.\nAlice would lose 79 happiness units by sitting next to Carol.\nAlice would lose 2 happiness units by sitting next to David.\nBob would gain 83 happiness units by sitting next to Alice.\nBob would lose 7 happiness units by sitting next to Carol.\nBob would lose 63 happiness units by sitting next to David.\nCarol would lose 62 happiness units by sitting next to Alice.\nCarol would gain 60 happiness units by sitting next to Bob.\nCarol would gain 55 happiness units by sitting next to David.\nDavid would gain 46 happiness units by sitting next to Alice.\nDavid would lose 7 happiness units by sitting next to Bob.\nDavid would gain 41 happiness units by sitting next to Carol.\n`
}


function _86(md){return(
md`### Part 1`
)}

async function _knights_of_dinner_table_1(FileAttachment,get_permutations)
{
  // thinking kinda gonna be like Day 9, where we need maps of everyone to everyone
  const Seating = {
    Person: new Set(),
    NextTo: new Map()
  }
  
  const raw = await FileAttachment("day_13.txt").text()
  // const raw = sample_13
  const parsed = raw.split("\n")
  parsed.pop()

  parsed.reduce(({Person, NextTo}, nxt) => {
    const [, person, pos_neg, happiness, next_to] = nxt.match(/([a-zA-Z]+) would (gain|lose) (\d+) happiness units by sitting next to ([a-zA-Z]+)/)
    Person.add(person)
    Person.add(next_to)
    NextTo.set(person, ( NextTo.get(person) || new Map() ).set(next_to, pos_neg === "gain" ? +happiness : -happiness ))
    return {Person, NextTo}
  }, Seating)

  return Seating

  const all_permutations = get_permutations([...Seating.Person])

  let all_arrangements = []
  for (const circle of all_permutations) {
    const happiness = circle.map((d, i, me) => {
      // calculate rights only so we don't double count
      const right = i === me.length-1 ? me[0] : me[i+1]
      return Seating.NextTo.get(d).get(right) + Seating.NextTo.get(right).get(d)
    })
    all_arrangements.push(happiness)
  }

  const total_happiness = all_arrangements.map(d => d.reduce((acc, nxt) => acc + nxt, 0))

  return Math.max(...total_happiness)
}


function _88(md){return(
md`### Part 2`
)}

async function _knights_of_dinner_table_2(FileAttachment,get_permutations)
{
  // forgot to add myself!!
  const Seating = {
    Person: new Set(),
    NextTo: new Map()
  }
  
  const raw = await FileAttachment("day_13.txt").text()
  // const raw = sample_13
  const parsed = raw.split("\n")
  parsed.pop()

  parsed.reduce(({Person, NextTo}, nxt) => {
    const [, person, pos_neg, happiness, next_to] = nxt.match(/([a-zA-Z]+) would (gain|lose) (\d+) happiness units by sitting next to ([a-zA-Z]+)/)
    Person.add(person)
    Person.add(next_to)
    NextTo.set(person, ( NextTo.get(person) || new Map() ).set(next_to, pos_neg === "gain" ? +happiness : -happiness ))
    return {Person, NextTo}
  }, Seating)

  Seating.Person.forEach(d => {
    Seating.NextTo.get(d).set("Me", 0)
    Seating.NextTo.set("Me", (Seating.NextTo.get("Me") || new Map()).set(d, 0))
  })
  Seating.Person.add("Me")
  
  const all_permutations = get_permutations([...Seating.Person])

  let all_arrangements = []
  for (const circle of all_permutations) {
    const happiness = circle.map((d, i, me) => {
      // calculate rights only so we don't double count
      const right = i === me.length-1 ? me[0] : me[i+1]
      return Seating.NextTo.get(d).get(right) + Seating.NextTo.get(right).get(d)
    })
    all_arrangements.push(happiness)
  }

  const total_happiness = all_arrangements.map(d => d.reduce((acc, nxt) => acc + nxt, 0)).filter(d => d > 500)

  return Math.max(...total_happiness)
  // return total_happiness
}


function _90(md){return(
md`## Day 14`
)}

function _sample_14()
{
  return `Comet can fly 14 km/s for 10 seconds, but then must rest for 127 seconds.\nDancer can fly 16 km/s for 11 seconds, but then must rest for 162 seconds.\n`
}


function _92(md){return(
md`### Part 1`
)}

async function _reindeer_olympics_1(FileAttachment,reindeer_race)
{
  const raw = await FileAttachment("day_14.txt").text()
  // const raw = sample_14
  const parsed = raw.split("\n")
  parsed.pop()

  const all_reindeer = parsed.map(d => {
    const [, reindeer, speed, fly_time, rest_time] = d
      .match(/([a-zA-Z]+) can fly (\d+) km\/s for (\d+) seconds, but then must rest for (\d+) seconds./)
    return {name: reindeer, speed: +speed, fly_time: +fly_time, rest_time: +rest_time}
  })

  const finished_race = all_reindeer.map(d => {
    return {name: d.name, distance: reindeer_race(d, 2503)}
  })
  
  return Math.max(...finished_race.map(d => d.distance))
}


function _94(md){return(
md`### Part 2`
)}

async function _reindeer_olympics_2(FileAttachment,reindeer_race)
{
  const raw = await FileAttachment("day_14.txt").text()
  // const raw = sample_14
  const parsed = raw.split("\n")
  parsed.pop()

  const all_reindeer = parsed.map(d => {
    const [, reindeer, speed, fly_time, rest_time] = d
      .match(/([a-zA-Z]+) can fly (\d+) km\/s for (\d+) seconds, but then must rest for (\d+) seconds./)
    return {name: reindeer, speed: +speed, fly_time: +fly_time, rest_time: +rest_time, wins: 0}
  })

  const time_series = new Array(2503).fill(0).map((d, i) => i + 1)

  const all_races = time_series.map(duration => {
    return all_reindeer.map(reindeer => {
      return {name: reindeer.name, distance: reindeer_race(reindeer, duration)}
    })
  })

  const winners = all_races.map(stage => {
    const winning_distance = Math.max(...stage.map(reindeers => reindeers.distance))
    return stage.filter(d => d.distance === winning_distance).map(d => d.name)
  })
  
  const final_scores = winners.reduce((acc, nxt) => {
    nxt.map(reindeer => {
      acc[reindeer] ? acc[reindeer] += 1 : acc[reindeer] = 1
    })
    return acc
  }, {})
  
  return Math.max(...Object.values(final_scores))
}


function _96(md){return(
md`## Day 15`
)}

function _sample_15()
{
  return `Butterscotch: capacity -1, durability -2, flavor 6, texture 3, calories 8\nCinnamon: capacity 2, durability 3, flavor -2, texture -1, calories 3\n`
}


function _98(md){return(
md`### Part 1`
)}

async function _science_hungry_people_1(FileAttachment)
{
  const raw = await FileAttachment("day_15.txt").text()
  // const raw = sample_15
  const parsed = raw.split("\n")
  parsed.pop()

  const ingredients = parsed.reduce((acc, nxt) => {
    const [, ingredient, capacity, durability, flavor, texture, calories] = nxt
      .match(/([a-zA-z]+): capacity (-?\d+), durability (-?\d+), flavor (-?\d+), texture (-?\d+), calories (-?\d+)/)
    acc[ingredient] = {capacity: +capacity, durability: +durability, flavor: +flavor, texture: +texture, calories: +calories}
    return acc
  }, {})

  function mixtures(num_ingredients, teaspoons) {
    if (num_ingredients < 2) return [[teaspoons]]
    const teaspoon_arr = new Array(teaspoons+1).fill(0).map((d, i) => i)
    return teaspoon_arr.reduce((mixes, amount) => {
      return mixes.concat(
        mixtures(num_ingredients - 1, teaspoons - amount).map(d => [amount, ...d])
      )
    }, [])
  }
  
  const all_ingredient_ratios = mixtures(Object.keys(ingredients).length, 100)
  
  const all_scores = all_ingredient_ratios.map(ratios => {
    return ratios.map((amount, i) => Object.values(Object.values(ingredients)[i]).map(d => amount*d))
  })

  const zip = (...arr) => Array(Math.max(...arr.map(a => a.length))).fill().map((_,i) => arr.map(a => a[i]))
  
  const all_final_scores = all_scores.map(d => { 
    const combined_vals = zip(...d).map(pairing => pairing.reduce((acc, nxt) => nxt + acc, 0))
    const cals = combined_vals.pop()
    return {
      score: combined_vals.map(value => value < 0 ? 0 : value).reduce((acc, nxt) => acc * nxt, 1),
      calories: cals
    }
  })

  return all_final_scores
}


function _100(d3,science_hungry_people_1){return(
d3.max(science_hungry_people_1.map(d => d.score))
)}

function _101(md){return(
md`### Part 2`
)}

function _102(d3,science_hungry_people_1){return(
d3.max(science_hungry_people_1.filter(d => d.calories === 500).map(d => d.score))
)}

function _103(md){return(
md`## Appendix`
)}

function _d3(require){return(
require("d3@7.9")
)}

function _MD5(){return(
function(e) {
    function h(a, b) {
        var c, d, e, f, g;
        e = a & 2147483648;
        f = b & 2147483648;
        c = a & 1073741824;
        d = b & 1073741824;
        g = (a & 1073741823) + (b & 1073741823);
        return c & d ? g ^ 2147483648 ^ e ^ f : c | d ? g & 1073741824 ? g ^ 3221225472 ^ e ^ f : g ^ 1073741824 ^ e ^ f : g ^ e ^ f
    }

    function k(a, b, c, d, e, f, g) {
        a = h(a, h(h(b & c | ~b & d, e), g));
        return h(a << f | a >>> 32 - f, b)
    }

    function l(a, b, c, d, e, f, g) {
        a = h(a, h(h(b & d | c & ~d, e), g));
        return h(a << f | a >>> 32 - f, b)
    }

    function m(a, b, d, c, e, f, g) {
        a = h(a, h(h(b ^ d ^ c, e), g));
        return h(a << f | a >>> 32 - f, b)
    }

    function n(a, b, d, c, e, f, g) {
        a = h(a, h(h(d ^ (b | ~c), e), g));
        return h(a << f | a >>> 32 - f, b)
    }

    function p(a) {
        var b = "",
            d = "",
            c;
        for (c = 0; 3 >= c; c++) d = a >>> 8 * c & 255, d = "0" + d.toString(16), b += d.substr(d.length - 2, 2);
        return b
    }
    var f = [],
        q, r, s, t, a, b, c, d;
    e = function(a) {
        a = a.replace(/\r\n/g, "\n");
        for (var b = "", d = 0; d < a.length; d++) {
            var c = a.charCodeAt(d);
            128 > c ? b += String.fromCharCode(c) : (127 < c && 2048 > c ? b += String.fromCharCode(c >> 6 | 192) : (b += String.fromCharCode(c >> 12 | 224), b += String.fromCharCode(c >> 6 & 63 | 128)), b += String.fromCharCode(c & 63 | 128))
        }
        return b
    }(e);
    f = function(b) {
        var a, c = b.length;
        a = c + 8;
        for (var d = 16 * ((a - a % 64) / 64 + 1), e = Array(d - 1), f = 0, g = 0; g < c;) a = (g - g % 4) / 4, f = g % 4 * 8, e[a] |= b.charCodeAt(g) << f, g++;
        a = (g - g % 4) / 4;
        e[a] |= 128 << g % 4 * 8;
        e[d - 2] = c << 3;
        e[d - 1] = c >>> 29;
        return e
    }(e);
    a = 1732584193;
    b = 4023233417;
    c = 2562383102;
    d = 271733878;
    for (e = 0; e < f.length; e += 16) q = a, r = b, s = c, t = d, a = k(a, b, c, d, f[e + 0], 7, 3614090360), d = k(d, a, b, c, f[e + 1], 12, 3905402710), c = k(c, d, a, b, f[e + 2], 17, 606105819), b = k(b, c, d, a, f[e + 3], 22, 3250441966), a = k(a, b, c, d, f[e + 4], 7, 4118548399), d = k(d, a, b, c, f[e + 5], 12, 1200080426), c = k(c, d, a, b, f[e + 6], 17, 2821735955), b = k(b, c, d, a, f[e + 7], 22, 4249261313), a = k(a, b, c, d, f[e + 8], 7, 1770035416), d = k(d, a, b, c, f[e + 9], 12, 2336552879), c = k(c, d, a, b, f[e + 10], 17, 4294925233), b = k(b, c, d, a, f[e + 11], 22, 2304563134), a = k(a, b, c, d, f[e + 12], 7, 1804603682), d = k(d, a, b, c, f[e + 13], 12, 4254626195), c = k(c, d, a, b, f[e + 14], 17, 2792965006), b = k(b, c, d, a, f[e + 15], 22, 1236535329), a = l(a, b, c, d, f[e + 1], 5, 4129170786), d = l(d, a, b, c, f[e + 6], 9, 3225465664), c = l(c, d, a, b, f[e + 11], 14, 643717713), b = l(b, c, d, a, f[e + 0], 20, 3921069994), a = l(a, b, c, d, f[e + 5], 5, 3593408605), d = l(d, a, b, c, f[e + 10], 9, 38016083), c = l(c, d, a, b, f[e + 15], 14, 3634488961), b = l(b, c, d, a, f[e + 4], 20, 3889429448), a = l(a, b, c, d, f[e + 9], 5, 568446438), d = l(d, a, b, c, f[e + 14], 9, 3275163606), c = l(c, d, a, b, f[e + 3], 14, 4107603335), b = l(b, c, d, a, f[e + 8], 20, 1163531501), a = l(a, b, c, d, f[e + 13], 5, 2850285829), d = l(d, a, b, c, f[e + 2], 9, 4243563512), c = l(c, d, a, b, f[e + 7], 14, 1735328473), b = l(b, c, d, a, f[e + 12], 20, 2368359562), a = m(a, b, c, d, f[e + 5], 4, 4294588738), d = m(d, a, b, c, f[e + 8], 11, 2272392833), c = m(c, d, a, b, f[e + 11], 16, 1839030562), b = m(b, c, d, a, f[e + 14], 23, 4259657740), a = m(a, b, c, d, f[e + 1], 4, 2763975236), d = m(d, a, b, c, f[e + 4], 11, 1272893353), c = m(c, d, a, b, f[e + 7], 16, 4139469664), b = m(b, c, d, a, f[e + 10], 23, 3200236656), a = m(a, b, c, d, f[e + 13], 4, 681279174), d = m(d, a, b, c, f[e + 0], 11, 3936430074), c = m(c, d, a, b, f[e + 3], 16, 3572445317), b = m(b, c, d, a, f[e + 6], 23, 76029189), a = m(a, b, c, d, f[e + 9], 4, 3654602809), d = m(d, a, b, c, f[e + 12], 11, 3873151461), c = m(c, d, a, b, f[e + 15], 16, 530742520), b = m(b, c, d, a, f[e + 2], 23, 3299628645), a = n(a, b, c, d, f[e + 0], 6, 4096336452), d = n(d, a, b, c, f[e + 7], 10, 1126891415), c = n(c, d, a, b, f[e + 14], 15, 2878612391), b = n(b, c, d, a, f[e + 5], 21, 4237533241), a = n(a, b, c, d, f[e + 12], 6, 1700485571), d = n(d, a, b, c, f[e + 3], 10, 2399980690), c = n(c, d, a, b, f[e + 10], 15, 4293915773), b = n(b, c, d, a, f[e + 1], 21, 2240044497), a = n(a, b, c, d, f[e + 8], 6, 1873313359), d = n(d, a, b, c, f[e + 15], 10, 4264355552), c = n(c, d, a, b, f[e + 6], 15, 2734768916), b = n(b, c, d, a, f[e + 13], 21, 1309151649), a = n(a, b, c, d, f[e + 4], 6, 4149444226), d = n(d, a, b, c, f[e + 11], 10, 3174756917), c = n(c, d, a, b, f[e + 2], 15, 718787259), b = n(b, c, d, a, f[e + 9], 21, 3951481745), a = h(a, q), b = h(b, r), c = h(c, s), d = h(d, t);
    return (p(a) + p(b) + p(c) + p(d)).toLowerCase()
}
)}

function _extract_wire_pieces(){return(
function extract_wire_pieces(command) { 
    const wire_1 = command.match(/^[a-z0-9]+/g)
    const operation = command.match(/[A-Z]+/g) ? command.match(/[A-Z]+/g) : command.match(/[0-9]+/g) ? null : ["COPY"]
    const wire_2 = command.match(/[a-z0-9]+(?=\s->)/g)
    const store = command.match(/(?<=\s->\s)[a-z]+/g)
    return {wire_1: wire_1 ? wire_1[0] : null, 
            operation: operation ? operation[0] : null,
            wire_2: wire_2 ? wire_2[0] : null,
            store: store ? store[0] : null,
            orig: command}
  }
)}

function _process_signal_steps(){return(
function process_signal_steps(wire_vals, steps, debug = false) {

    var remaining_steps = steps

    if (debug) console.log("remainder = ", remaining_steps)
    
    for (let i = 0; i < steps.length; i++) {
      const all_vals = Object.keys(wire_vals)
      const current_step = steps[i]
      if (debug) console.log("current step = ", current_step)
      const current_wires = current_step.req.filter(d => /^[a-z]+$/.test(d))
      if (debug) console.log("current wires = ", current_wires)
      if (current_wires.every(d => all_vals.includes(d))) { // check if all current wires needed have a value
        // calculate new value and store value in all wires array
        if (debug) console.log("operation = ", current_step.operation)
        if (current_step.operation === "AND") {
          const a = +current_step.wire_1 ? +current_step.wire_1 : wire_vals[current_step.wire_1]
          const b = +current_step.wire_2 ? +current_step.wire_2 : wire_vals[current_step.wire_2]
          wire_vals[current_step.store] = a & b
        } else if (current_step.operation === "OR") {
          wire_vals[current_step.store] = wire_vals[current_step.wire_1] | wire_vals[current_step.wire_2]
        } else if (current_step.operation === "NOT") {
          wire_vals[current_step.store] = ~ (wire_vals[current_step.wire_2] >>> 0) & 0xFFFF
        } else if (current_step.operation === "LSHIFT") {
          wire_vals[current_step.store] = (wire_vals[current_step.wire_1] << +current_step.wire_2) & 0xFFFF
        } else if (current_step.operation === "RSHIFT") {
          wire_vals[current_step.store] = (wire_vals[current_step.wire_1] >>> +current_step.wire_2) & 0xFFFF
        } else if (current_step.operation === "COPY") {
          wire_vals[current_step.store] = wire_vals[current_step.wire_2]
        }
        // remove step from steps
        remaining_steps = remaining_steps.filter(item => item !== current_step)
      }
    }

    if (remaining_steps.length > 0) {
      process_signal_steps(wire_vals, remaining_steps)
    }

    return [wire_vals, remaining_steps]
  }
)}

function _process_look_and_say(){return(
function process_look_and_say(input_num) {
  // originally converted to numbers, but was rounding with scientific notation
  // keeping everything as strings so specificity isn't lost over time
  const num_runs = input_num
    .toString()
    .match(/([0-9])(\1)*/g)
    .reduce((acc, nxt) => acc + nxt.length + nxt[0], "")
  return num_runs
}
)}

function _get_permutations(){return(
function get_permutations(locs) {
    let res = []
    function permute(arr, m = []) {
      if (arr.length === 0) {
        res.push(m)
      } else {
        for (let i = 0; i < arr.length; i++) {
          let curr = arr.slice()
          let next = curr.splice(i, 1)
          permute(curr.slice(), m.concat(next))
        }
      }
      return res
    }
    
    return permute(locs)
  }
)}

function _corporate_next_valid_password(){return(
function corporate_next_valid_password(current_password) {
  const alphabet = Array.from({ length: 26 }, (_, i) => String.fromCharCode('a'.charCodeAt(0) + i))
  
  function next_password(string) {
    const remaining = string.slice(0, -1)
    const next_let = alphabet.indexOf(string.substr(-1))+1
    return next_let < alphabet.length
      ? remaining + alphabet[next_let]
      : next_password(remaining) + alphabet[0]
  }

  function check_password(string) {
    const invalid_letters = /[iol]/g.test(string)
    const needs_doubles = Array.from(new Set(string.match(/([a-z])\1/g))).length > 1
    const has_sequence = [...string.matchAll(/(?=([a-z]{3}))/g)].some(d => alphabet.join("").includes(d[1]))
    return !invalid_letters && needs_doubles && has_sequence
  }
  
  function get_next_password(string) {
    let next = string
    while (true) {
      next = next_password(next)
      if (check_password(next)) return next
    }
  }

  return get_next_password(current_password)
}
)}

function _flatten(){return(
function flatten(object, pre = '', delim = ".") {
  return Object.keys(object).reduce((acc, nxt) => { // maps through each item and will build a list as we go
    const prefix = pre.length ? pre + delim : '' // build out prefix string to keep track of levels
    if (typeof object[nxt] == 'object' && object[nxt] !== null) { // if object then index inside and recursively call again
      Object.assign(acc, flatten(object[nxt], prefix + nxt, delim)) // pass new prefix + nxt to create new prefix
    } else { // otherwise assign the result
      acc[prefix + nxt] = object[nxt] // create new prefix with prefix + nxt and save value 
    }

    return acc // allow function to go up levels once it hits bottom of tree
  }, {}) // init empty obj
}
)}

function _flatten_with_skips(){return(
function flatten_with_skips(object, pre = '', delim = ".", skip_string = "red") {
    return Object.keys(object).reduce((acc, nxt) => { // maps through each item and will build a list as we go
      const prefix = pre.length ? pre + delim : '' // build out prefix string to keep track of levels
      if (typeof object[nxt] == 'object' && object[nxt] !== null) { // if object then index inside and recursively call again
        if (Object.prototype.toString.call(object[nxt]) == '[object Object]') {
          const obj_vals = Object.values(object[nxt])
          obj_vals.some(d => d === skip_string)
            ? Object.assign(acc)
            : Object.assign(acc, flatten_with_skips(object[nxt], prefix + nxt, delim, skip_string))
        } else {
          Object.assign(acc, flatten_with_skips(object[nxt], prefix + nxt, delim, skip_string)) // pass new prefix + nxt to create new prefix
        }
      } else { // otherwise assign the result
        acc[prefix + nxt] = object[nxt] // create new prefix with prefix + nxt and save value 
      }
  
      return acc // allow function to go up levels once it hits bottom of tree
    }, {}) // init empty obj
  }
)}

function _reindeer_race(){return(
function reindeer_race(reindeer, duration) {
    const cycle_time = reindeer.fly_time + reindeer.rest_time
    const full_cycles = Math.floor(duration/cycle_time)
    const remainder = duration % cycle_time

    const full_distance = full_cycles*reindeer.fly_time*reindeer.speed
    const remainder_distance = remainder >= reindeer.fly_time ? reindeer.fly_time*reindeer.speed : remainder*reindeer.speed

    return full_distance + remainder_distance
  }
)}

export default function define(runtime, observer) {
  const main = runtime.module();
  function toString() { return this.url; }
  const fileAttachments = new Map([
    ["day_1.txt", {url: new URL("./files/3a6ffb8e0776432f26fe07590998a402c64d7fb413b698b1162219172945d3f4b3d5bf8ffb65cc947fc35c01f61e4e260d2409ba46f2b7aa48e67ab97377640e.txt", import.meta.url), mimeType: "text/plain", toString}],
    ["day_3.txt", {url: new URL("./files/85ccd21a504e077d7c005a61d67ae6910add996a876e76ad32fe465419eb1652cfa56dc90b3ce87752a383ee0d93420b5e1a7a42060d162e5246f2c20252a1ba.txt", import.meta.url), mimeType: "text/plain", toString}],
    ["day_2.txt", {url: new URL("./files/5dd4b81367e9da8f5bc05aae94f396c26a9a2fbf7cd8dfa09fd8461eb6a108d956b1d07e76a6688ee2390e4ca280c975811f0d2941e85e59b6e7bc0759676825.txt", import.meta.url), mimeType: "text/plain", toString}],
    ["day_5.txt", {url: new URL("./files/43abe1a5865242dd0d4a22b1b1fce74f8a74c67823a7c589462aeec028f10cf7f5e6f6162fd4c40320b6270822ab037d8c5cad757a4610080d4a3e8befdf3b19.txt", import.meta.url), mimeType: "text/plain", toString}],
    ["day_6.txt", {url: new URL("./files/3930d59289ea13e5dd4115015d60d0881718edc9b620c31ff8260e2954accd21d030ae3ad3baf1ac61d31b7b08f56adb5207e8cb8013927bddb68f9245a84718.txt", import.meta.url), mimeType: "text/plain", toString}],
    ["day_7.txt", {url: new URL("./files/caca51081be762e8af98787d1cf40870fd25aa049036b76f52ec2003d3ec4286968c6a5971f5dfc82bb38059b9f4e3da428b6f47aafee683e04f00f418bc87fc.txt", import.meta.url), mimeType: "text/plain", toString}],
    ["day_8.txt", {url: new URL("./files/603680f7ff51a174e956287707e7310e9e7bc1fec0689b80fcb8549759dcdf249ba2cf34806d40d21b5fd1b0277dfe812c1664818436f7bbf5b47925c33c36e4.txt", import.meta.url), mimeType: "text/plain", toString}],
    ["day_9.txt", {url: new URL("./files/6eef2f0d8a4440279d8ccc1cd38304d1ea1997b7cbb55569f1104301d483f64452fd9737ea164ed5f844bce2db4e1ee4a92b58d58d2008f9d3b0ee4b375d72b2.txt", import.meta.url), mimeType: "text/plain", toString}],
    ["day_12.txt", {url: new URL("./files/77067bee886e9e44a7e777f75bd577dc5df57765cf92d2812a8992c445ca1e7692df48be78d201505330c9a391b7bcdad767e7f47081db58f7ddff526ee0777a.txt", import.meta.url), mimeType: "text/plain", toString}],
    ["day_13.txt", {url: new URL("./files/9a3e4e07bc9caeb7e849dd024d3ecf2992f2fc6ff8f18b27a18329f0e0cfa3e297fc2e28092ce2f4016957c24002bbd7fbc04dc6c377df33c9d5e1a42f839071.txt", import.meta.url), mimeType: "text/plain", toString}],
    ["day_14.txt", {url: new URL("./files/7b5faa250cc1f45b0cd0b73ccde44507a9da8302a9a638b3bb693d4b77f0d73be9882466099e2c1a4cc6d627d2539073593cea4e48fa185d8f5adb8544b67c5e.txt", import.meta.url), mimeType: "text/plain", toString}],
    ["day_15.txt", {url: new URL("./files/e06765eb11f3327fff247656d517ea82a298ffe5e8aa0c3596331a8f7784a3b0344aae05f100fe210334087fcb112c2bfcee443dc64933ad29d57cec3e4b027e.txt", import.meta.url), mimeType: "text/plain", toString}]
  ]);
  main.builtin("FileAttachment", runtime.fileAttachments(name => fileAttachments.get(name)));
  main.variable(observer()).define(["md"], _1);
  main.variable(observer()).define(["md"], _2);
  main.variable(observer()).define(["md"], _3);
  main.variable(observer("day_1_input")).define("day_1_input", ["FileAttachment"], _day_1_input);
  main.variable(observer()).define(["md"], _5);
  main.variable(observer()).define(["day_1_input"], _6);
  main.variable(observer()).define(["md"], _7);
  main.variable(observer("floor_tracker")).define("floor_tracker", ["day_1_input"], _floor_tracker);
  main.variable(observer()).define(["floor_tracker"], _9);
  main.variable(observer()).define(["md"], _10);
  main.variable(observer("day_2_input")).define("day_2_input", ["FileAttachment"], _day_2_input);
  main.variable(observer()).define(["md"], _12);
  main.variable(observer("total_paper")).define("total_paper", ["day_2_input"], _total_paper);
  main.variable(observer()).define(["md"], _14);
  main.variable(observer("total_ribbon")).define("total_ribbon", ["day_2_input"], _total_ribbon);
  main.variable(observer()).define(["md"], _16);
  main.variable(observer("day_3_input")).define("day_3_input", ["FileAttachment"], _day_3_input);
  main.variable(observer()).define(["md"], _18);
  main.variable(observer("houses")).define("houses", ["day_3_input"], _houses);
  main.variable(observer()).define(["md"], _20);
  main.variable(observer("santa_houses")).define("santa_houses", ["day_3_input"], _santa_houses);
  main.variable(observer("robo_houses")).define("robo_houses", ["day_3_input"], _robo_houses);
  main.variable(observer("unique_houses")).define("unique_houses", ["santa_houses","robo_houses"], _unique_houses);
  main.variable(observer()).define(["md"], _24);
  main.variable(observer("day_4_input")).define("day_4_input", _day_4_input);
  main.variable(observer()).define(["md"], _26);
  main.variable(observer("hash_num")).define("hash_num", _hash_num);
  main.variable(observer()).define(["md"], _28);
  main.variable(observer("hash_num_longer")).define("hash_num_longer", _hash_num_longer);
  main.variable(observer()).define(["md"], _30);
  main.variable(observer("day_5_input")).define("day_5_input", ["FileAttachment"], _day_5_input);
  main.variable(observer()).define(["md"], _32);
  main.variable(observer("nice_strings")).define("nice_strings", ["day_5_input"], _nice_strings);
  main.variable(observer()).define(["md"], _34);
  main.variable(observer("really_nice_strings")).define("really_nice_strings", ["day_5_input"], _really_nice_strings);
  main.variable(observer()).define(["md"], _36);
  main.variable(observer("day_6_input")).define("day_6_input", ["FileAttachment"], _day_6_input);
  main.variable(observer()).define(["md"], _38);
  main.variable(observer("lights_on")).define("lights_on", ["day_6_input","d3"], _lights_on);
  main.variable(observer()).define(["md"], _40);
  main.variable(observer("translated_lights_on")).define("translated_lights_on", ["day_6_input","d3"], _translated_lights_on);
  main.variable(observer()).define(["md"], _42);
  main.variable(observer("sample_7")).define("sample_7", _sample_7);
  main.variable(observer("day_7_input")).define("day_7_input", ["FileAttachment","extract_wire_pieces"], _day_7_input);
  main.variable(observer()).define(["md"], _45);
  main.variable(observer("final_signal")).define("final_signal", ["day_7_input","process_signal_steps"], _final_signal);
  main.variable(observer()).define(["final_signal"], _47);
  main.variable(observer()).define(["md"], _48);
  main.variable(observer("copy_a_to_b_signal")).define("copy_a_to_b_signal", ["extract_wire_pieces","process_signal_steps","final_signal","FileAttachment","day_7_input"], _copy_a_to_b_signal);
  main.variable(observer()).define(["md"], _50);
  main.variable(observer("sample_8")).define("sample_8", _sample_8);
  main.variable(observer("day_8_input")).define("day_8_input", ["FileAttachment"], _day_8_input);
  main.variable(observer()).define(["md"], _53);
  main.variable(observer("matchsticks_1")).define("matchsticks_1", ["day_8_input"], _matchsticks_1);
  main.variable(observer()).define(["md"], _55);
  main.variable(observer("matchsticks_2")).define("matchsticks_2", ["day_8_input"], _matchsticks_2);
  main.variable(observer()).define(["md"], _57);
  main.variable(observer("sample_9")).define("sample_9", _sample_9);
  main.variable(observer("day_9_input")).define("day_9_input", ["FileAttachment"], _day_9_input);
  main.variable(observer()).define(["md"], _60);
  main.variable(observer("all_in_single_night_dists")).define("all_in_single_night_dists", ["day_9_input","get_permutations"], _all_in_single_night_dists);
  main.variable(observer()).define(["all_in_single_night_dists"], _62);
  main.variable(observer()).define(["md"], _63);
  main.variable(observer()).define(["all_in_single_night_dists"], _64);
  main.variable(observer()).define(["md"], _65);
  main.variable(observer("sample_10")).define("sample_10", _sample_10);
  main.variable(observer("day_10_input")).define("day_10_input", _day_10_input);
  main.variable(observer()).define(["md"], _68);
  main.variable(observer("elves_look_elves_say_1")).define("elves_look_elves_say_1", ["day_10_input","process_look_and_say"], _elves_look_elves_say_1);
  main.variable(observer()).define(["md"], _70);
  main.variable(observer("elves_look_elves_say_2")).define("elves_look_elves_say_2", ["elves_look_elves_say_1","process_look_and_say"], _elves_look_elves_say_2);
  main.variable(observer()).define(["md"], _72);
  main.variable(observer("day_11_input")).define("day_11_input", _day_11_input);
  main.variable(observer()).define(["md"], _74);
  main.variable(observer("corporate_next_password_1")).define("corporate_next_password_1", ["corporate_next_valid_password","day_11_input"], _corporate_next_password_1);
  main.variable(observer()).define(["md"], _76);
  main.variable(observer("corporate_next_password_2")).define("corporate_next_password_2", ["corporate_next_valid_password","corporate_next_password_1"], _corporate_next_password_2);
  main.variable(observer()).define(["md"], _78);
  main.variable(observer("day_12_input")).define("day_12_input", ["FileAttachment"], _day_12_input);
  main.variable(observer()).define(["md"], _80);
  main.variable(observer("jsabacusframework_1")).define("jsabacusframework_1", ["flatten","day_12_input"], _jsabacusframework_1);
  main.variable(observer()).define(["md"], _82);
  main.variable(observer("jsabacusframework_2")).define("jsabacusframework_2", ["flatten_with_skips","day_12_input"], _jsabacusframework_2);
  main.variable(observer()).define(["md"], _84);
  main.variable(observer("sample_13")).define("sample_13", _sample_13);
  main.variable(observer()).define(["md"], _86);
  main.variable(observer("knights_of_dinner_table_1")).define("knights_of_dinner_table_1", ["FileAttachment","get_permutations"], _knights_of_dinner_table_1);
  main.variable(observer()).define(["md"], _88);
  main.variable(observer("knights_of_dinner_table_2")).define("knights_of_dinner_table_2", ["FileAttachment","get_permutations"], _knights_of_dinner_table_2);
  main.variable(observer()).define(["md"], _90);
  main.variable(observer("sample_14")).define("sample_14", _sample_14);
  main.variable(observer()).define(["md"], _92);
  main.variable(observer("reindeer_olympics_1")).define("reindeer_olympics_1", ["FileAttachment","reindeer_race"], _reindeer_olympics_1);
  main.variable(observer()).define(["md"], _94);
  main.variable(observer("reindeer_olympics_2")).define("reindeer_olympics_2", ["FileAttachment","reindeer_race"], _reindeer_olympics_2);
  main.variable(observer()).define(["md"], _96);
  main.variable(observer("sample_15")).define("sample_15", _sample_15);
  main.variable(observer()).define(["md"], _98);
  main.variable(observer("science_hungry_people_1")).define("science_hungry_people_1", ["FileAttachment"], _science_hungry_people_1);
  main.variable(observer()).define(["d3","science_hungry_people_1"], _100);
  main.variable(observer()).define(["md"], _101);
  main.variable(observer()).define(["d3","science_hungry_people_1"], _102);
  main.variable(observer()).define(["md"], _103);
  main.variable(observer("d3")).define("d3", ["require"], _d3);
  main.variable(observer("MD5")).define("MD5", _MD5);
  main.variable(observer("extract_wire_pieces")).define("extract_wire_pieces", _extract_wire_pieces);
  main.variable(observer("process_signal_steps")).define("process_signal_steps", _process_signal_steps);
  main.variable(observer("process_look_and_say")).define("process_look_and_say", _process_look_and_say);
  main.variable(observer("get_permutations")).define("get_permutations", _get_permutations);
  main.variable(observer("corporate_next_valid_password")).define("corporate_next_valid_password", _corporate_next_valid_password);
  main.variable(observer("flatten")).define("flatten", _flatten);
  main.variable(observer("flatten_with_skips")).define("flatten_with_skips", _flatten_with_skips);
  main.variable(observer("reindeer_race")).define("reindeer_race", _reindeer_race);
  return main;
}
