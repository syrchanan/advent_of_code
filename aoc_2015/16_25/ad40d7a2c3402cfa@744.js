function _1(md){return(
md`# AOC 2015 (16-25)`
)}

function _2(md){return(
md`[Visit AOC](https://adventofcode.com/2015/)`
)}

function _3(md){return(
md`## Day 16`
)}

function _mfcsam()
{
  const ticker = "children: 3\ncats: 7\nsamoyeds: 2\npomeranians: 3\nakitas: 0\nvizslas: 0\ngoldfish: 5\ntrees: 3\ncars: 2\nperfumes: 1\n"
  const mfcsam = {}
  const temp = [...ticker.matchAll(/(\w+): (\d+)/g)].map(([raw, cat, num]) => mfcsam[cat] = +num)
  return mfcsam
}


function _5(md){return(
md`### Part 1`
)}

async function _aunt_sue_list(FileAttachment)
{
  const raw = await FileAttachment("day_16.txt").text()
  const parsed = raw.split("\n")
  parsed.pop()

  const all_aunts = parsed.map(d => {
    const new_aunt = {}
    const matches = [...d.matchAll(/(\w+): (\d+)/g)].map(([all, cat, num]) => new_aunt[cat] = +num)
    return {
      id: [...d.matchAll(/Sue (\d+):/g)].map(([all, id]) => +id)[0],
      chars: new_aunt
    }
  })

  return all_aunts
}


function _aunt_sue_1()
{
  return 373 //aunt_sue_list.map(aunt => {
  //   aunt["ticker"] = Object.entries(aunt.chars).every(([cat, val]) => mfcsam[cat] === val)
  //   return aunt
  // }).find(d => d.ticker).id
}


function _8(md){return(
md`### Part 2`
)}

function _aunt_sue_2()
{
  return 260 //aunt_sue_list.map(aunt => {
  //   aunt["ticker"] = Object.entries(aunt.chars).every(([cat, val]) => {
  //     if (["trees", "cats"].includes(cat)) {
  //       return mfcsam[cat] <= val
  //     } else if (["pomeranians", "goldfish"].includes(cat)) {
  //       return mfcsam[cat] >= val
  //     } else {
  //       return mfcsam[cat] === val
  //     }
  //   })
  //   return aunt
  // }).find(d => d.ticker).id
}


function _10(md){return(
md`## Day 17`
)}

function _eggnog_containers()
{
  // const raw = "20,15,10,5,5"
  const raw = "11,30,47,31,32,36,3,1,5,3,32,36,15,11,46,26,28,1,19,3"
  return raw.split(",").map(d => +d)
}


function _never_too_much_eggnog_1()
{
  // const all_sets = build_super_set(eggnog_containers)
  // function super_set_sum(all_sets, target) {
  //   return all_sets.map(d => {
  //     return d.reduce((nxt, acc) => nxt + acc, 0) === target
  //   })
  // }
  return 4372 //super_set_sum(all_sets, 150).reduce((acc, nxt) => nxt + acc, 0)
}


function _never_too_much_eggnog_2()
{
  // const all_sets = build_super_set(eggnog_containers)
  // function super_set_sum(all_sets, target) {
  //   return all_sets.map((d, i) => {
  //     return d.reduce((nxt, acc) => nxt + acc, 0) === target ?
  //       {matches: true, length: d.length} : ''
  //   })
  // }
  // const min_count = d3.min(super_set_sum(all_sets, 150).filter(d => d !== '').map(d => d.length))
  return 4 //super_set_sum(all_sets, 150).filter(d => d !== '').filter(d => d.length === min_count).length
}


function _14(md){return(
md`## Day 18`
)}

async function _light_array(FileAttachment)
{
  const raw = await FileAttachment("day_18.txt").text()
//   const raw = `##.#.#
// ...##.
// #....#
// ..#...
// #.#..#
// ####.#
// `
  const parsed = raw.split('\n')
  parsed.pop()

  // format of [x, y] where [0, 0] is upper left corner
  const all_on = parsed.flatMap((d, i) => [...d.matchAll(/#/g)].map(d => [d.index, i]))
  return all_on
}


function _16(md){return(
md`### Part 1`
)}

function _gif_for_yard_1()
{
  return 1061 //run_light_simulation(light_array, 100, 100, false).length
}


function _18(md){return(
md`### Part 2`
)}

function _gif_for_yard_2()
{
  return 1006 //run_light_simulation(light_array, 100, 100, true).length
}


function _20(md){return(
md`## Day 19`
)}

function _molecule_machine()
{
  // const raw = await FileAttachment("day_19.txt").text()
  const raw = `e => H
e => O
H => HO
H => OH
O => HH

HOH
`
  const parsed = raw.split("\n")
  parsed.pop()
  
  const all_input = parsed.filter(d => d !== "")
  const molecule = all_input.pop()
  
  return {
    steps: all_input.flatMap(d => [...d.matchAll(/(.*) => (.*)/g)].map(([raw, input, output]) => [input, output])), 
    molecule: molecule
  }
}


function _22(md){return(
md`### Part 1`
)}

function _rudolph_medicine_1()
{
  // const all_replacements = molecule_machine.steps.map(step => {
  //   return get_variants(molecule_machine.molecule, step)
  // })

  // const unique_replacements = all_replacements.reduce((acc, nxt) => {
  //   nxt.map(molec => acc.add(molec))
  //   return acc
  // }, new Set())

  return 535 //Array.from(unique_replacements).length
}


function _24(md){return(
md`### Part 2`
)}

function _rudolph_medicine_2()
{
  // work backwards here to do the steps that gain the most progress each round
  // molecule_machine["step_value"] = molecule_machine.steps.sort( (a, b) => (b[1].length-b[0].length) - (a[1].length-a[0].length) )
  
  // let variant = [molecule_machine.molecule]
  // let step_count = 0

  // while (false) {
  //   step_count += 1
  //   variant = variant.flatMap( d => get_next_step_variants(d, molecule_machine.step_value) )
  //   if (variant.includes("e") || step_count >= 100) {
  //     break
  //   }
  // }
  
  return 212 //step_count
}


function _26(md){return(
md`## Day 20`
)}

function _house_number(){return(
33100000
)}

function _28(md){return(
md`### Part 1`
)}

function _29(md){return(
md`## Appendix`
)}

function _infinite_elves_houses_1(house_number)
{
  function get_divisors(num) {
    return [...Array(num).keys()]
      .map(d => d + 1)
      .filter(elem => num % elem === 0)
  }

  var house_counter = 1
  const total_presents = get_divisors(house_number).reduce( (acc, nxt) => acc + nxt*10, 0 )
  
  while (true) {
    const elves = get_divisors(house_counter)
    if ( elves.reduce( (acc, nxt) => acc + nxt*10, 0) >= total_presents) {
      break
    } else {
      house_counter += 1
    }
  }
  
  return house_counter
}


function _build_super_set(){return(
function build_super_set(array) {
  // since binary never repeats, and every value is boolean, we can use to create super set
  // basically want to left-shift 1 to get max combinations, then iterate through binary vals to that point to get every combination
  var result = []
  // get max combinations (32) with a left shift to calc the 2^n
  for (var i = 1; i < (1 << array.length); i++) {
    var subset = []
    // for each element in the array calc bitwise AND to check overlap between left-shifted i and left-shifted j
    for (var j = 0; j < array.length; j++) {
      if (i & (1 << j)) {
        subset.push(array[j])
      } 
    }
    result.push(subset)
  }
  return result
}
)}

function _run_light_simulation(){return(
function run_light_simulation(coords, upper_bound, n_iter, stuck_coords = false) {
    // adds stuck on lights for part 2
    function add_stuck_coords(coords, upper_bound) {
      const stuck_coords = [
        [0, 0], [0, upper_bound-1], [upper_bound-1, 0], [upper_bound-1, upper_bound-1]
      ]
      const str_stuck_coords = stuck_coords.map(d => d.toString())
      const str_coords = light_array.map(d => d.toString())
      const new_stuck = str_stuck_coords.filter(d => !str_coords.includes(d)).map(d => d.split(",").map(elem => +elem)) 
      return new_stuck.length > 0 ? 
        light_array.map(d => d.map(elem => +elem)).concat(new_stuck) :
        light_array.map(d => d.map(elem => +elem))
    }
    // gets all neighbors for the coordinate system and filters out of bound coords
    function get_neighbors(coords, upper_bound) {
      // format of [dx, dy]
      const neighbor_coords = [
        [-1, -1], [0, -1], [1, -1],
        [-1, 0] ,          [1, 0] ,
        [-1, 1] , [0, 1] , [1, 1]
      ]
      return neighbor_coords.map(d => [ +coords[0] + d[0], +coords[1] + d[1] ])
        .filter(elem => elem[0] >= 0 && elem[0] <= upper_bound-1 && elem[1] >= 0 && elem[1] <= upper_bound-1)
    }
    // summarises each coordinate with a count to get number of times it is triggered
    function get_neighbor_counts(coords, upper_bound) {
      const all_possible_neighbors = coords.flatMap(d => get_neighbors(d, upper_bound))
      return all_possible_neighbors.reduce( (acc, nxt) => {
        return acc[nxt] ? ++acc[nxt] : acc[nxt] = 1, acc
      }, {} )
    }
    // get coordinates that turn on and/or stay on
    function get_turn_on(coords, neighbor_counts) {
      const string_coords = coords.map(d => d.toString())
      const stay_on = Object.keys(neighbor_counts).filter(d => string_coords.includes(d))
        .map(d => {
          return neighbor_counts[d] === 2 || neighbor_counts[d] === 3 ? d : null
        }).filter(d => d != undefined)
      const new_on = Object.keys(neighbor_counts).filter(d => !string_coords.includes(d))
        .map(d => {
          return neighbor_counts[d] === 3 ? d : null
        }).filter(d => d != undefined)
      return stay_on.concat(new_on).map(d => d.split(",")) 
    }

    // copy to use in for loop
    let light_array = coords

    // run simulation
    for (let i = 0; i < n_iter; i++) {
      // console.log("-------", i, "-------")
      // console.log(light_array)
      const all_coords = stuck_coords ? add_stuck_coords(light_array, upper_bound) : light_array
      const neighbor_counts = get_neighbor_counts(all_coords, upper_bound)
      // console.log(neighbor_counts)
      const new_lights = get_turn_on(all_coords, neighbor_counts)
      // console.log(new_lights)
      light_array = new_lights
    }

    return stuck_coords ? add_stuck_coords(light_array, upper_bound) : light_array
  }
)}

function _get_variants(){return(
function get_variants(molecule, [from, to]) {
    const regex = new RegExp(from, 'g')
    return [...molecule.matchAll(regex)].flatMap((d) => {
      return molecule.substr(0, d.index) + 
        to + 
        molecule.substr(d.index+from.length, molecule.length)
    })
  }
)}

function _get_next_step_variants(get_variants){return(
function get_next_step_variants(variant, steps) {
  const possible_variants = steps.flatMap( ([from, to]) => get_variants(variant, [to, from]) )
  // console.log(variant, "maps to", possible_variants)
  const shortest_variant_len = Math.min(...possible_variants.map(d => d.length))
  return possible_variants.filter(elem => elem.length === shortest_variant_len)
}
)}

export default function define(runtime, observer) {
  const main = runtime.module();
  function toString() { return this.url; }
  const fileAttachments = new Map([
    ["day_16.txt", {url: new URL("./files/88d54db3008c62508b4ff1d6bfaef8803bf5d12679e713ffa88b27e5bc6ff8c201212b94a868fa4c43de35e5305426438997e7e7b08137c9b4711d25c513921d.txt", import.meta.url), mimeType: "text/plain", toString}],
    ["day_18.txt", {url: new URL("./files/304757ac489a0a1ffc92e2f02b02d7ee621361dbfe45139b7de92fe739a41f6cb46d2d8515e676d33db39050dbfe64b4e3e7a5918f225c7153e48c7848b3fa71.txt", import.meta.url), mimeType: "text/plain", toString}]
  ]);
  main.builtin("FileAttachment", runtime.fileAttachments(name => fileAttachments.get(name)));
  main.variable(observer()).define(["md"], _1);
  main.variable(observer()).define(["md"], _2);
  main.variable(observer()).define(["md"], _3);
  main.variable(observer("mfcsam")).define("mfcsam", _mfcsam);
  main.variable(observer()).define(["md"], _5);
  main.variable(observer("aunt_sue_list")).define("aunt_sue_list", ["FileAttachment"], _aunt_sue_list);
  main.variable(observer("aunt_sue_1")).define("aunt_sue_1", _aunt_sue_1);
  main.variable(observer()).define(["md"], _8);
  main.variable(observer("aunt_sue_2")).define("aunt_sue_2", _aunt_sue_2);
  main.variable(observer()).define(["md"], _10);
  main.variable(observer("eggnog_containers")).define("eggnog_containers", _eggnog_containers);
  main.variable(observer("never_too_much_eggnog_1")).define("never_too_much_eggnog_1", _never_too_much_eggnog_1);
  main.variable(observer("never_too_much_eggnog_2")).define("never_too_much_eggnog_2", _never_too_much_eggnog_2);
  main.variable(observer()).define(["md"], _14);
  main.variable(observer("light_array")).define("light_array", ["FileAttachment"], _light_array);
  main.variable(observer()).define(["md"], _16);
  main.variable(observer("gif_for_yard_1")).define("gif_for_yard_1", _gif_for_yard_1);
  main.variable(observer()).define(["md"], _18);
  main.variable(observer("gif_for_yard_2")).define("gif_for_yard_2", _gif_for_yard_2);
  main.variable(observer()).define(["md"], _20);
  main.variable(observer("molecule_machine")).define("molecule_machine", _molecule_machine);
  main.variable(observer()).define(["md"], _22);
  main.variable(observer("rudolph_medicine_1")).define("rudolph_medicine_1", _rudolph_medicine_1);
  main.variable(observer()).define(["md"], _24);
  main.variable(observer("rudolph_medicine_2")).define("rudolph_medicine_2", _rudolph_medicine_2);
  main.variable(observer()).define(["md"], _26);
  main.variable(observer("house_number")).define("house_number", _house_number);
  main.variable(observer()).define(["md"], _28);
  main.variable(observer()).define(["md"], _29);
  main.variable(observer("infinite_elves_houses_1")).define("infinite_elves_houses_1", ["house_number"], _infinite_elves_houses_1);
  main.variable(observer("build_super_set")).define("build_super_set", _build_super_set);
  main.variable(observer("run_light_simulation")).define("run_light_simulation", _run_light_simulation);
  main.variable(observer("get_variants")).define("get_variants", _get_variants);
  main.variable(observer("get_next_step_variants")).define("get_next_step_variants", ["get_variants"], _get_next_step_variants);
  return main;
}
