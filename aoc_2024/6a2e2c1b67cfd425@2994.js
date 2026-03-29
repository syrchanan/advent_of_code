import define1 from "./450051d7f1174df8@255.js";

function _1(md){return(
md`# Advent of Code 2024
[AOC 2024](https://adventofcode.com/)`
)}

function _2(md){return(
md`## Day 10`
)}

function _input_10()
{
//   const basic = `0123
// 1234
// 8765
// 9876`
//   const sample = `...0...
// ...1...
// ...2...
// 6543456
// 7.....7
// 8.....8
// 9.....9`
//   const sample_2 = `..90..9
// ...1.98
// ...2..7
// 6543456
// 765.987
// 876....
// 987....`
//   const sample_3 = `10..9..
// 2...8..
// 3...7..
// 4567654
// ...8..3
// ...9..2
// .....01`
//   const sample_full = `89010123
// 78121874
// 87430965
// 96549874
// 45678903
// 32019012
// 01329801
// 10456732`

//   const raw = `5678543238765121087216787432128921016563210454323433
// 4169654119654037892107894549017430457654782369412812
// 3018767001843246543210787678186543368945691078908903
// 2189678914980158934345698187098901275632100165001894
// 3434589125678767891016521096167872984789321874112765
// 7823678034569876780123434545252766543215476903233456
// 6910167012423495679654321032341057630306985012945101
// 5401986543410584508765678211352348921437894123876298
// 4323877892543673210104569300235496530890123434565387
// 3210967871652598789213075410145687432765210123432456
// 0101454960701659654322186703456710101854321076501201
// 1012343459898741023763099812769823478923212987655652
// 4323012321101232212854210129876012569012503234234743
// 5011001410765540101940110238787112876503414105109892
// 6722340543894691001233221045698108976434565696589321
// 9821059652023782317874536789587012885325676787678780
// 9778968701110678498965945893496543494018989801210690
// 8769878889231589567767893672109824323561234892309541
// 1454399998342490430850104589678012012370348763458032
// 0141287107654321521943213212565503123987659654567123
// 1230236256565410101237870101419654598543210508948910
// 2340145348978321253210965432308765687696501417654323
// 3986501567899010344789876323219454766787432321078890
// 5677432450987432455670189410012349845696501434569701
// 0548901321976501964563208231987210036723109621435652
// 1239678100823457877854010145676210129814918730898543
// 4310369234710165756905423210122305610905825623567678
// 3423456765600874543814554761201456723876734514410569
// 2102109894321984562323669854398556894985232305320438
// 3076521003965433871234778034567647895894101476761023
// 4585412312870122930129872129867634456783230585872310
// 5694303456781211123123401256798521065656187694965432
// 6783201019892100054076540346543438980521090123456501
// 0340112387653456963981639457832523671439876101219602
// 1258903490144327870190128768901214512112725614308712
// 2569876589231016983278787434980108903003014525456893
// 1876767676546781074349896523076587654394523496327854
// 0945778789035690165234765014123496543487621087018969
// 1239869876124789234105676543287017012567634589829678
// 9018756765453210785411085010196528921298565676543549
// 8723605034301305696532398923483437430143476589762138
// 7634514125212154387783437654589016521052187679854023
// 6501323896521093210598568943078723632367098512763210
// 7432454787436789765677678732189654045458963403892001
// 8901343474345658894389589823476902102167872354301123
// 7623676543216743001210438214567813458054961065689054
// 5012389012109812123309321301054324569123452876548765
// 4589438729001901014578010102344567078212556989231076
// 3676567438782342145665430230133898167901665476102989
// 2109652145699654398765421321212101237810174345603478
// 1078743034328765219876323478903894376521089298714565
// 2167634145410898701101210569816765489432100107623434`

//   const map = raw.split("\n").map(d => d.split("").map(Number))
  
//   const trailheads = []
//   for (let row = 0; row < map.length; row ++) {
//     for (let col = 0; col < map[0].length; col ++) {
//       if ( map[row][col] === 0 ) trailheads.push([row, col])
//     }
//   }
//   return {
//     map: map,
//     dims: [map.length, map[0].length],
//     trailheads: trailheads 
//   }
}


function _4(md){return(
md`### Part 1`
)}

function _day_10_part_1()
{
  
  // const moves = [
  //   [-1, 0], // up
  //   [0, 1], // right
  //   [1, 0], // down
  //   [0, -1] // left    
  // ]

  // const walk_path = (map, [r, c], [nrow, ncol], moves, summits) => {
    
  //   // get current value
  //   const val = map[r][c]

  //   // return 1 for summit
  //   if (val === 9) {
  //     // console.log("summit reached at = ", [r, c])
  //     summits.add(r << 8 | c)
  //     return summits
  //   }

  //   // get all neighbor vals
  //   const valid_step = moves.slice().map(d => [ d[0] + r, d[1] + c ])
  //     .filter(([r, c]) => r < nrow && r >= 0 && c < ncol && c >= 0)
  //     .filter(([r, c]) => map[r][c] === val + 1)

  //   if (valid_step.length >= 0) return valid_step.flatMap( coord => walk_path(map, coord, [nrow, ncol], moves, summits))
    
  // }
  
  // return input_10.trailheads
  //   .map(coord => walk_path(input_10.map, coord, input_10.dims, moves, new Set()))
  //   .reduce( (acc, nxt) => acc + nxt[0].size, 0)
  
}


function _6(md){return(
md`### Part 2`
)}

function _day_10_part_2()
{
  
  // const moves = [
  //   [-1, 0], // up
  //   [0, 1], // right
  //   [1, 0], // down
  //   [0, -1] // left    
  // ]

  // const walk_path = (map, [r, c], [nrow, ncol], moves) => {
    
  //   // get current value
  //   const val = map[r][c]

  //   // return 1 for summit
  //   if (val === 9) {
  //     // console.log("summit reached at = ", [r, c])
  //     return 1
  //   }

  //   // get all neighbor vals
  //   const valid_step = moves.slice().map(d => [ d[0] + r, d[1] + c ])
  //     .filter(([r, c]) => r < nrow && r >= 0 && c < ncol && c >= 0)
  //     .filter(([r, c]) => map[r][c] === val + 1)

  //   if (valid_step.length >= 0) return valid_step.flatMap( coord => walk_path(map, coord, [nrow, ncol], moves))
    
  // }
  
  // return input_10.trailheads
  //   .flatMap(coord => walk_path(input_10.map, coord, input_10.dims, moves))
  //   .length
  
}


function _8(md){return(
md`## Day 11`
)}

function _input_11()
{
  // const sample = `125 17`

  // const raw = `4610211 4 0 59 3907 201586 929 33750`

  // return [...raw.matchAll(/\d+/g)].flatMap(d => +d[0])
}


function _10(md){return(
md`### Part 1`
)}

function _day_11_part_1()
{
  // const num_blinks = 25
  // let stones = input_11
  
  // for (let i = 0; i < num_blinks; i++) {
  //   stones = stones.flatMap(stone_split)
  // }

  // return stones.length
}


function _12(md){return(
md`### Part 2`
)}

function _day_11_part_2()
{
  // too long, need to make better algorithm
  // each stone will have a discreet split set, and we never care about the order really, 
  // since each stone will split and change according to itself, not any neighbors
  // so let's try keeping track of all the stones and their counts in a Map

  // const num_blinks = 75
  // let stones = input_11.map(d => [d, 1])

  // for (let i = 0; i < num_blinks; i++) {
  //   const counts = new Map()
  //   stones.forEach( ([stone, count]) => {
  //     stone_split(stone).forEach((new_stone) => {
  //       counts.set( new_stone, (counts.get(new_stone) || 0) + count)
  //     })
  //   })
  //   stones = [...counts.entries()] 
  // }

  // return stones.reduce( (acc, nxt) => acc + nxt[1], 0 )
  
}


function _14(md){return(
md`## Day 12`
)}

function _input_12()
{
//   const basic = `AAAA
// BBCD
// BBCC
// EEEC`

//   const sample = `OOOOO
// OXOXO
// OOOOO
// OXOXO
// OOOOO`

//   const sample_full = `RRRRIICCFF
// RRRRIICCCF
// VVRRRCCFFF
// VVRCCCJFFF
// VVVVCJJCFE
// VVIVCCJJEE
// VVIIICJJEE
// MIIIIIJJEE
// MIIISIJEEE
// MMMISSJEEE`

//   const raw = await FileAttachment("day_12_24@1.txt").text()

//   const garden = raw.split("\r\n").map(d => d.split(""))

//   return {
//     garden: garden,
//     nrow: garden.length,
//     ncol: garden[0].length
//   }
}


function _16(md){return(
md`### Part 1`
)}

function _day_12_part_1()
{  

  // // build holder
  // const garden_plots = {
  //   cells: input_12.garden.flatMap( (row, r) => row.map( (_, c) => mask([r, c]) )),
  //   regions: new Map(),
  //   visited: new Set(),
  //   area: new Map(),
  //   perimeter: new Map()
  // }

  // // build all regions, store visited coords so they can be skipped
  // garden_plots.cells.forEach(coord => {
  //   if (!garden_plots.visited.has(coord)) {
  //     const region_set = find_region(input_12.garden, unmask(coord))
  //     garden_plots.regions.set(coord, [...region_set])
  //     Array.from(region_set).forEach(d => garden_plots.visited.add(d))
  //   }
  // })

  // // calculate area by number of uniques in each region
  // garden_plots.regions.forEach( (region, id) => {
  //   garden_plots.area.set(id, region.length)
  // })

  // // get perimeter by iterating through each cell in a region and counting undefined or non-equal neighbors
  // garden_plots.regions.forEach( (region, id) => {
  //   garden_plots.perimeter.set( id, region.reduce((acc, nxt) => {
  //     return count_perimeter(input_12.garden, unmask(nxt)) + acc
  //   }, 0) )
  // })

  // // multiply area*perimeter for each region and sum
  // return garden_plots.regions.keys().reduce((acc, nxt) => {
  //   return ( garden_plots.area.get(nxt) * garden_plots.perimeter.get(nxt) ) + acc
  // }, 0)
}


function _18(md){return(
md`### Part 2`
)}

function _day_12_part_2()
{
  // so for this part, we need to count edges of each region
  // initially I thought about counting each edge and facing
  // ex: row 12 up will count the same as row 12 up in another column
  // however, it occurred to me that # of corners === # of sides in a polygon
  // so let's do a similar approach where we walk each region, and keep a set of corners

  // build holder
  // const garden_plots = {
  //   cells: input_12.garden.flatMap( (row, r) => row.map( (_, c) => mask([r, c]) )),
  //   regions: new Map(),
  //   visited: new Set(),
  //   area: new Map(),
  //   sides: new Map()
  // }

  // // build all regions, store visited coords so they can be skipped
  // garden_plots.cells.forEach(coord => {
  //   if (!garden_plots.visited.has(coord)) {
  //     const region_set = find_region(input_12.garden, unmask(coord))
  //     garden_plots.regions.set(coord, [...region_set])
  //     Array.from(region_set).forEach(d => garden_plots.visited.add(d))
  //   }
  // })

  // // calculate area by number of uniques in each region
  // garden_plots.regions.forEach( (region, id) => {
  //   garden_plots.area.set(id, region.length)
  // })

  // // calculate number of sides per region by counting corners
  // garden_plots.regions.forEach( (region, id) => {
  //   console.log("====")
  //   console.log(id)
  //   garden_plots.sides.set(
  //     id, 
  //     region.reduce((acc, nxt) => {
  //       // sum and unweight the corners
  //       return acc + d3.sum(corners.flatMap(neighbors => count_sides( input_12.garden, unmask(nxt), neighbors )))/3
  //     }, 0)
  //   )
  // })

  // // multiply area*sides for each region and sum
  // return garden_plots.regions.keys().reduce((acc, nxt) => {
  //   return ( garden_plots.area.get(nxt) * garden_plots.sides.get(nxt) ) + acc
  // }, 0)
}


function _20(md){return(
md`## Day 13`
)}

function _day_13_input()
{

//   const sample = `Button A: X+94, Y+34
// Button B: X+22, Y+67
// Prize: X=8400, Y=5400

// Button A: X+26, Y+66
// Button B: X+67, Y+21
// Prize: X=12748, Y=12176

// Button A: X+17, Y+86
// Button B: X+84, Y+37
// Prize: X=7870, Y=6450

// Button A: X+69, Y+23
// Button B: X+27, Y+71
// Prize: X=18641, Y=10279`

//   const raw = await FileAttachment("day_13_24.txt").text()

//   return raw.split("\r\n\r\n")
//     .map( d => [...d.matchAll(/\d+/g)].map( elem => +elem[0] ) )
  
}


function _22(md){return(
md`### Part 1`
)}

function _day_13_part_1()
{
  
  // return day_13_input
  //   .map(d => solve_system(d))
  //   .filter(elem => elem != undefined)
  //   .filter( ([x, y]) => x <= 100 && y <= 100 )
  //   .reduce( (acc, [x, y]) => acc + x*3 + y, 0)
  
}


function _24(md){return(
md`## Part 2`
)}

function _day_13_part_2()
{

  // return day_13_input
  //   .map(d => solve_system(d, 10000000000000))
  //   .filter(elem => elem != undefined)
  //   // .filter( ([x, y]) => x <= 100 && y <= 100 )
  //   .reduce( (acc, [x, y]) => acc + x*3 + y, 0)
  
}


function _26(md){return(
md`## Day 14`
)}

function _day_14_input()
{
//   const sample = `p=0,4 v=3,-3
// p=6,3 v=-1,-3
// p=10,3 v=-1,2
// p=2,0 v=2,-1
// p=0,0 v=1,3
// p=3,0 v=-2,-2
// p=7,6 v=-1,-3
// p=3,0 v=-1,-2
// p=9,3 v=2,3
// p=7,3 v=-1,2
// p=2,4 v=2,-3
// p=9,5 v=-3,-3`

//   const raw = `p=9,89 v=-73,-15
// p=0,11 v=-26,-93
// p=42,38 v=30,1
// p=53,4 v=49,38
// p=42,83 v=63,-60
// p=42,62 v=70,-3
// p=67,18 v=21,-58
// p=10,89 v=19,94
// p=59,101 v=-77,67
// p=0,19 v=54,-73
// p=76,75 v=-10,96
// p=7,29 v=-95,-25
// p=69,65 v=-70,-5
// p=40,81 v=41,-67
// p=40,81 v=-20,-37
// p=79,28 v=-48,-65
// p=50,31 v=7,-45
// p=68,93 v=-4,91
// p=96,30 v=12,31
// p=73,40 v=79,-62
// p=6,57 v=61,-1
// p=21,85 v=40,-11
// p=52,15 v=25,8
// p=42,53 v=-76,-51
// p=98,30 v=6,-45
// p=60,95 v=59,16
// p=52,48 v=-84,-76
// p=64,64 v=66,63
// p=79,13 v=55,61
// p=33,85 v=-49,-96
// p=12,34 v=-96,33
// p=80,62 v=-8,-58
// p=29,0 v=-32,79
// p=80,39 v=60,57
// p=83,41 v=28,20
// p=49,79 v=63,23
// p=75,46 v=-1,-48
// p=61,35 v=-55,66
// p=60,84 v=-7,-8
// p=24,81 v=-27,-29
// p=22,47 v=-34,-80
// p=21,47 v=32,-49
// p=44,95 v=77,64
// p=59,84 v=21,99
// p=32,22 v=-20,83
// p=32,78 v=18,72
// p=81,70 v=27,46
// p=23,91 v=-44,-8
// p=33,83 v=81,-32
// p=72,44 v=-62,63
// p=6,2 v=66,-3
// p=95,53 v=30,50
// p=15,87 v=-51,-87
// p=79,88 v=20,-34
// p=11,86 v=-89,15
// p=10,53 v=8,79
// p=83,81 v=-99,-85
// p=60,75 v=-95,-5
// p=32,66 v=-41,-82
// p=7,34 v=-48,26
// p=62,79 v=-84,-82
// p=32,33 v=72,87
// p=54,96 v=-94,-15
// p=43,98 v=-52,-62
// p=34,64 v=-65,-62
// p=61,51 v=55,-73
// p=26,64 v=-20,-2
// p=85,16 v=92,-17
// p=55,6 v=-98,-36
// p=35,18 v=53,-96
// p=84,31 v=-81,89
// p=5,84 v=-89,-4
// p=85,42 v=-94,-47
// p=78,16 v=38,-90
// p=38,59 v=-76,52
// p=5,37 v=-61,-97
// p=96,15 v=89,-17
// p=71,65 v=17,99
// p=89,58 v=-29,54
// p=19,87 v=50,16
// p=10,20 v=-68,-70
// p=16,57 v=-65,25
// p=35,9 v=-37,-46
// p=82,10 v=86,36
// p=45,41 v=-69,-86
// p=5,21 v=-3,-87
// p=35,11 v=88,32
// p=39,94 v=-61,92
// p=81,88 v=24,19
// p=33,10 v=-48,15
// p=14,42 v=71,-77
// p=33,99 v=67,-85
// p=67,77 v=52,-7
// p=9,61 v=-61,48
// p=57,68 v=52,74
// p=89,58 v=-29,-77
// p=54,5 v=-75,78
// p=25,94 v=74,94
// p=30,65 v=-86,-54
// p=47,45 v=46,16
// p=98,19 v=-35,-37
// p=97,71 v=-92,46
// p=64,40 v=57,-21
// p=100,32 v=-51,-73
// p=80,91 v=87,-42
// p=86,82 v=90,-9
// p=56,11 v=94,87
// p=31,66 v=74,-54
// p=52,70 v=-84,-1
// p=87,85 v=-18,-85
// p=6,102 v=-40,14
// p=15,2 v=-37,60
// p=39,90 v=-97,67
// p=26,74 v=-34,97
// p=33,79 v=74,-84
// p=71,27 v=83,58
// p=83,31 v=-32,33
// p=98,15 v=9,88
// p=27,44 v=36,38
// p=86,96 v=90,-15
// p=80,67 v=87,-27
// p=73,99 v=48,-11
// p=12,82 v=95,-87
// p=54,79 v=-73,21
// p=100,55 v=-33,29
// p=18,4 v=12,-12
// p=72,33 v=79,53
// p=42,81 v=-16,-99
// p=26,91 v=29,20
// p=75,26 v=55,58
// p=17,86 v=78,45
// p=27,54 v=-41,78
// p=25,87 v=50,70
// p=35,73 v=-66,97
// p=100,40 v=-79,-55
// p=38,82 v=-76,-32
// p=16,69 v=78,20
// p=85,34 v=13,83
// p=22,60 v=6,34
// p=38,11 v=32,63
// p=42,93 v=4,-12
// p=9,71 v=5,-55
// p=100,3 v=-83,-83
// p=68,102 v=48,-55
// p=19,75 v=46,-7
// p=23,49 v=-79,57
// p=51,90 v=63,-59
// p=32,67 v=-33,3
// p=40,86 v=91,-51
// p=32,98 v=-27,-11
// p=48,60 v=27,-12
// p=34,80 v=67,72
// p=87,48 v=58,-78
// p=73,76 v=-43,-98
// p=18,69 v=-97,-41
// p=5,30 v=40,3
// p=81,82 v=-88,-35
// p=75,82 v=-26,37
// p=92,40 v=-31,-72
// p=6,28 v=-75,-71
// p=14,54 v=-75,-8
// p=65,72 v=71,-90
// p=51,27 v=-80,34
// p=21,93 v=78,43
// p=19,20 v=54,8
// p=78,53 v=-56,48
// p=20,49 v=48,93
// p=12,6 v=-75,-44
// p=34,30 v=81,53
// p=54,22 v=63,-42
// p=84,35 v=8,68
// p=37,32 v=53,-96
// p=97,14 v=79,49
// p=78,51 v=79,30
// p=1,90 v=-68,-8
// p=54,19 v=56,87
// p=26,57 v=88,78
// p=56,75 v=-7,-6
// p=79,77 v=-71,-81
// p=82,81 v=27,-37
// p=68,30 v=-21,-42
// p=42,8 v=-38,13
// p=1,34 v=-10,77
// p=21,70 v=-52,67
// p=77,37 v=-8,-46
// p=57,65 v=73,-81
// p=33,77 v=-33,95
// p=33,28 v=-34,-19
// p=74,21 v=-53,-96
// p=56,102 v=-66,-68
// p=12,52 v=96,-4
// p=96,92 v=2,-9
// p=27,31 v=1,33
// p=81,56 v=-77,-27
// p=3,27 v=76,-3
// p=99,97 v=44,68
// p=73,7 v=80,66
// p=25,65 v=-97,23
// p=33,85 v=51,28
// p=8,99 v=-75,15
// p=16,74 v=40,42
// p=30,80 v=67,-3
// p=88,38 v=-25,59
// p=21,20 v=-58,8
// p=45,33 v=-31,-17
// p=34,37 v=25,-23
// p=37,99 v=-76,38
// p=77,65 v=13,-4
// p=98,16 v=-77,45
// p=24,61 v=11,-52
// p=86,101 v=-1,-39
// p=50,43 v=70,29
// p=41,10 v=84,-92
// p=31,61 v=88,-32
// p=42,50 v=42,2
// p=31,43 v=24,-57
// p=90,61 v=42,-88
// p=64,83 v=-21,70
// p=42,57 v=51,43
// p=12,1 v=78,86
// p=62,56 v=59,76
// p=46,79 v=-91,-66
// p=97,19 v=2,86
// p=88,25 v=86,34
// p=83,89 v=-94,60
// p=71,2 v=36,-60
// p=99,19 v=-49,96
// p=29,92 v=67,97
// p=72,99 v=-75,-76
// p=98,22 v=90,-83
// p=52,80 v=-28,-83
// p=43,11 v=-21,-43
// p=80,52 v=-46,27
// p=6,96 v=68,-63
// p=67,50 v=-69,-69
// p=53,20 v=-33,-8
// p=21,12 v=40,-69
// p=43,21 v=87,81
// p=22,96 v=-55,-15
// p=44,27 v=91,-37
// p=34,23 v=74,32
// p=49,35 v=74,-20
// p=9,42 v=3,89
// p=36,26 v=-10,84
// p=52,37 v=-45,81
// p=48,16 v=63,-43
// p=23,25 v=-20,86
// p=27,85 v=-97,-30
// p=37,40 v=-58,23
// p=33,44 v=-65,6
// p=35,16 v=3,-12
// p=57,77 v=45,72
// p=39,46 v=32,-52
// p=68,33 v=-14,-17
// p=42,39 v=36,-6
// p=56,100 v=98,-67
// p=10,11 v=-9,36
// p=20,78 v=-50,-61
// p=18,88 v=61,71
// p=64,35 v=7,95
// p=90,69 v=-50,-53
// p=20,88 v=50,-17
// p=84,58 v=-53,83
// p=75,82 v=55,-79
// p=61,27 v=-59,63
// p=26,56 v=-27,-78
// p=98,13 v=-68,-20
// p=7,101 v=26,15
// p=26,5 v=-93,-63
// p=32,30 v=-79,61
// p=83,56 v=41,-51
// p=71,62 v=27,25
// p=5,61 v=51,13
// p=95,4 v=86,-77
// p=65,61 v=-26,-92
// p=32,54 v=-41,27
// p=72,102 v=-86,30
// p=87,75 v=-81,-57
// p=31,32 v=-55,81
// p=99,51 v=-1,-50
// p=5,23 v=4,77
// p=7,52 v=96,-11
// p=5,30 v=84,-36
// p=56,0 v=35,64
// p=53,78 v=-14,-58
// p=73,56 v=72,85
// p=24,38 v=40,89
// p=88,2 v=13,68
// p=30,68 v=-83,49
// p=13,95 v=-16,90
// p=48,27 v=34,89
// p=77,80 v=55,-9
// p=69,28 v=-39,85
// p=19,52 v=-51,-80
// p=10,28 v=-18,-88
// p=85,32 v=80,32
// p=55,86 v=11,10
// p=64,34 v=52,-22
// p=88,72 v=68,-4
// p=87,22 v=58,-68
// p=58,67 v=26,11
// p=85,45 v=76,-28
// p=39,64 v=-3,-29
// p=22,97 v=-9,-41
// p=5,60 v=40,-55
// p=61,1 v=-14,-37
// p=10,14 v=-2,-43
// p=50,0 v=-87,40
// p=97,8 v=-47,89
// p=61,94 v=-70,-61
// p=98,66 v=-47,23
// p=81,66 v=-85,-52
// p=76,47 v=-39,52
// p=2,58 v=-67,-45
// p=8,22 v=40,-46
// p=87,65 v=-66,-14
// p=4,6 v=34,-92
// p=98,26 v=-19,84
// p=45,4 v=77,61
// p=86,29 v=38,45
// p=27,15 v=57,11
// p=20,6 v=-76,20
// p=95,21 v=37,-46
// p=76,90 v=51,-86
// p=13,15 v=88,-39
// p=48,101 v=77,-89
// p=26,59 v=-86,-78
// p=76,3 v=-53,-19
// p=53,66 v=38,52
// p=27,31 v=36,33
// p=8,48 v=-79,-2
// p=2,20 v=-26,60
// p=77,32 v=-67,84
// p=25,85 v=8,69
// p=30,3 v=74,92
// p=18,5 v=-86,-66
// p=78,57 v=-56,-75
// p=12,28 v=-71,52
// p=48,60 v=14,-79
// p=81,71 v=-81,96
// p=64,90 v=-21,-60
// p=83,89 v=-39,-39
// p=15,56 v=71,-26
// p=76,39 v=65,25
// p=70,41 v=15,-28
// p=72,40 v=74,-85
// p=30,16 v=-48,61
// p=30,16 v=-62,-94
// p=97,18 v=-5,10
// p=31,25 v=71,-16
// p=98,46 v=-95,55
// p=34,79 v=46,72
// p=21,29 v=45,78
// p=75,15 v=13,31
// p=2,94 v=68,-10
// p=71,44 v=-63,-36
// p=82,66 v=-95,21
// p=38,75 v=47,9
// p=39,64 v=49,68
// p=31,92 v=71,-62
// p=3,15 v=61,-93
// p=12,98 v=95,55
// p=7,48 v=37,82
// p=42,80 v=81,-51
// p=10,17 v=12,10
// p=72,83 v=76,45
// p=73,70 v=80,-7
// p=13,49 v=-45,-34
// p=31,67 v=39,-29
// p=41,69 v=-95,45
// p=43,98 v=38,-96
// p=14,11 v=-12,-68
// p=1,18 v=9,-39
// p=30,53 v=1,-25
// p=79,17 v=-41,-88
// p=48,5 v=7,-18
// p=72,87 v=31,96
// p=56,34 v=-40,2
// p=21,11 v=8,60
// p=33,99 v=77,10
// p=7,20 v=-72,-42
// p=14,43 v=14,-5
// p=4,46 v=50,-1
// p=41,66 v=39,75
// p=93,100 v=37,-14
// p=5,57 v=-32,56
// p=36,42 v=-75,-99
// p=12,28 v=-6,-49
// p=68,93 v=-56,16
// p=92,29 v=-23,-37
// p=82,73 v=17,-34
// p=85,4 v=78,5
// p=4,60 v=-43,51
// p=6,38 v=68,29
// p=94,57 v=-55,-28
// p=22,95 v=-93,13
// p=66,14 v=-81,-65
// p=49,74 v=21,-83
// p=36,77 v=12,64
// p=2,84 v=-37,91
// p=49,36 v=-59,-49
// p=38,79 v=18,45
// p=77,91 v=44,66
// p=94,11 v=-57,10
// p=47,37 v=84,-47
// p=15,56 v=-16,98
// p=13,68 v=46,-74
// p=4,4 v=-97,-68
// p=27,43 v=-86,-58
// p=59,9 v=66,27
// p=18,51 v=-23,79
// p=20,96 v=39,-11
// p=23,14 v=-93,59
// p=36,100 v=20,-7
// p=65,52 v=-39,4
// p=23,13 v=-44,-1
// p=91,96 v=-57,-35
// p=57,10 v=66,-91
// p=79,4 v=62,-65
// p=50,45 v=7,-20
// p=76,81 v=-50,48
// p=10,14 v=-68,60
// p=9,45 v=-86,-26
// p=37,59 v=-54,38
// p=22,22 v=22,57
// p=17,102 v=43,14
// p=51,44 v=89,55
// p=39,73 v=-76,-31
// p=22,19 v=-79,-18
// p=70,85 v=-78,44
// p=74,102 v=-28,-89
// p=45,87 v=-27,15
// p=20,94 v=15,94
// p=74,79 v=24,-31
// p=85,25 v=-4,35
// p=63,35 v=38,84
// p=92,52 v=44,28
// p=75,56 v=-95,3
// p=75,18 v=-91,87
// p=48,19 v=-21,36
// p=68,95 v=-95,-65
// p=21,53 v=-61,44
// p=98,5 v=-20,70
// p=3,77 v=-36,97
// p=5,47 v=-58,-48
// p=76,61 v=-95,-79
// p=51,89 v=-14,-86
// p=68,22 v=6,58
// p=89,82 v=46,-25
// p=68,93 v=14,-64
// p=63,39 v=-76,6
// p=87,100 v=-18,13
// p=14,80 v=-37,-5
// p=45,68 v=70,76
// p=41,36 v=-83,55
// p=95,67 v=-57,-24
// p=45,78 v=56,18
// p=37,97 v=18,65
// p=81,49 v=82,-90
// p=17,62 v=85,-2
// p=20,93 v=-2,42
// p=15,54 v=-6,-48
// p=51,34 v=-87,-47
// p=98,80 v=10,-28
// p=32,75 v=74,-57
// p=38,34 v=25,-72
// p=27,39 v=64,-72
// p=52,2 v=14,-43
// p=9,0 v=-1,-4
// p=8,96 v=-85,-7
// p=27,74 v=-58,-5
// p=8,8 v=-26,89
// p=83,28 v=-88,-73
// p=19,21 v=22,61
// p=69,35 v=38,81
// p=62,65 v=17,50
// p=89,44 v=-50,-51
// p=58,19 v=-7,-93
// p=22,32 v=-86,-73
// p=60,23 v=-84,-66
// p=94,68 v=34,75
// p=82,42 v=-36,-73
// p=73,19 v=-21,56
// p=62,42 v=73,55
// p=60,62 v=-35,51
// p=54,13 v=-38,-12
// p=89,86 v=-1,12
// p=93,72 v=60,-59
// p=3,99 v=79,-89
// p=9,58 v=9,46
// p=72,33 v=79,1
// p=67,30 v=-39,59
// p=31,71 v=37,6
// p=32,84 v=-89,49
// p=93,18 v=82,56
// p=60,86 v=-77,18
// p=95,101 v=94,42
// p=35,27 v=-27,59
// p=49,46 v=49,1
// p=52,4 v=-66,-15`

//   return raw.split("\n").map(d => {
//     const [x, y, vx, vy] = d.match(/-?\d+/g).map(elem => Number(elem))
//     return {x: x, y: y, vx: vx, vy: vy}
//   })
  
}


function _28(md){return(
md`### Part 1`
)}

function _day_14_part_1()
{
  // const dims = {nrow: 103, ncol: 101}
  
  return 228457125 //quad_score( move_bots(day_14_input, dims, 100), dims ).reduce((acc, nxt) => acc * nxt, 1)
}


function _30(md){return(
md`### Part 2`
)}

function _day_14_part_2()
{
  // const dims = {nrow: 103, ncol: 101}
  // // full cycle will repeat every nrow*ncol times
  // const cycle = dims.nrow * dims.ncol

  // // copy bots
  // var new_bots = JSON.parse(JSON.stringify(day_14_input))
  
  // // don't want to calculate all of them, so let's try to see when the points are most structured in each dimension
  // // since largest period is 103 (in y direction), let's look at one cycle of each separately
  // const steps = []
  // d3.range(0, 103).forEach((i) => {
  //   steps.push({
  //     step: i, 
  //     xvar: d3.variance(new_bots, d => d.x), 
  //     yvar: d3.variance(new_bots, d => d.y)
  //   })
  //   new_bots = move_bots(new_bots, dims, 1)
  // })

  // // scanning through, looks like most are around 8-900, with some dropping below 500
  // // lets pull the first occasion it drops below this point
  // const var_steps = ({
  //   x: steps.filter((d) => d.xvar < 500)[0].step,
  //   y: steps.filter((d) => d.yvar < 500)[0].step
  // })

  // // now we know it is some step duplicate of the lowest var, so let's pull all those and get locs
  // return d3.range(1, cycle).filter(d => (d - var_steps.x) % dims.ncol === 0 || (d - var_steps.y) % dims.nrow === 0) 

  return 6493
}


function _32(){return(
undefined
)}

function _33()
{
  // // dims
  // const dims = {nrow: 103, ncol: 101}

  // // calculate positions
  // const df = move_bots(JSON.parse(JSON.stringify(day_14_input)), dims, 6493)

  // // plot points!
  // return Plot.plot({
  //   width: dims.ncol * 4,
  //   height: dims.nrow * 4,
  //   axis: null,
  //   marks: [
  //     Plot.cell(df, {
  //       x: "x",
  //       y: "y"
  //     })
  //   ]
  // })

  // // tree appears at 6493!
}


function _34(md){return(
md`## Day 15`
)}

function _day_15_input()
{
//   const sample = `########
// #..O.O.#
// ##@.O..#
// #...O..#
// #.#.O..#
// #...O..#
// #......#
// ########

// <^^>>>vv<
// v>>v<<`

//   const sample_2 = `#######
// #...#.#
// #.....#
// #..OO@#
// #..O..#
// #.....#
// #######

// <vv<<^^<<^^`

//   const large_sample = `##########
// #..O..O.O#
// #......O.#
// #.OO..O.O#
// #..O@..O.#
// #O#..O...#
// #O..O..O.#
// #.OO.O.OO#
// #....O...#
// ##########

// <vv>^<v^>v>^vv^v>v<>v^v<v<^vv<<<^><<><>>v<vvv<>^v^>^<<<><<v<<<v^vv^v>^
// vvv<<^>^v^^><<>>><>^<<><^vv^^<>vvv<>><^^v>^>vv<>v<<<<v<^v>^<^^>>>^<v<v
// ><>vv>v^v^<>><>>>><^^>vv>v<^^^>>v^v^<^^>v^^>v^<^v>v<>>v^v^<v>v^^<^^vv<
// <<v<^>>^^^^>>>v^<>vvv^><v<<<>^^^vv^<vvv>^>v<^^^^v<>^>vvvv><>>v^<<^^^^^
// ^><^><>>><>^^<<^^v>>><^<v>^<vv>>v>>>^v><>^v><<<<v>>v<v<v>vvv>^<><<>^><
// ^>><>^v<><^vvv<^^<><v<<<<<><^v<<<><<<^^<v<^^^><^>>^<v^><<<^>>^v<v^v<v^
// >^>>^v>vv>^<<^v<>><<><<v<<v><>v<^vv<<<>^^v^>^^>>><<^v>>v^v><^^>>^<>vv^
// <><^^>^^^<><vvvvv^v<v<<>^v<v>v<<^><<><<><<<^^<<<^<<>><<><^^^>^^<>^>v<>
// ^^>vv<^v^v<vv>^<><v<^v>^^^>>>^^vvv^>vvv<>>>^<^>>>>>^<<^v>^vvv<>^<><<v>
// v^^>>><<^^<>>^v^<v^vv<>v^<<>^<^v^v><^<<<><<^<v><v<>vv>>v><v^<vv<>v^<<^`

//   const input = await FileAttachment("day_15_24.txt").text()

//   const operator = sample_2
  
//   const split_at = [...operator.matchAll(/#/g)].slice(-1)[0].index + 1
//   const [grid, moves] = [operator.substr(0, split_at).split('\n'), operator.substr(split_at).replaceAll(/\n/g, '')]
//   const dims = { x: grid[0].length, y: grid.length }
//   const walls = [...grid.join("").matchAll(/#/g)].map(d => d.index).map(charpos => {
//     return { x: charpos % dims.x, y: Math.floor(charpos / dims.x) }
//   })
//   const bot = [...grid.join('').matchAll(/@/g)].map(char => {
//     return { x: char.index % dims.x, y: Math.floor(char.index / dims.x) }
//   })[0]
//   const boxes = [...grid.join('').matchAll(/O/g)].map(d => d.index).map(charpos => {
//     return { x: charpos % dims.x, y: Math.floor(charpos / dims.x) }
//   })
//   return {
//     dims: dims,
//     grid: grid,
//     walls: walls,
//     boxes: boxes,
//     robot: bot,
//     moves: moves.split("").map(d => {
//       return d === "<" ?
//         {x: -1, y: 0} : d === "^" ?
//         {x: 0, y: -1} : d === ">" ?
//         {x: 1, y: 0}  : d === "v" ?
//         {x: 0, y: 1} : {x: null, y: null}
//     })
//   }
}


function _36(md){return(
md`### Part 1`
)}

function _day_15_part_1()
{

  // on each move, check:
  // if position is a wall, then return current position -> DONE
  // if position is a box, check if applying same movement to box will hit wall (make recursive)
    // if true, then return current position
    // if false, box and robot move in sync
    // if it will instead hit another box, repeat above steps for that next box in line

  // const check_box_move = (pos, boxes, walls, diff) => {
  //   const next = { x: pos.x + diff.x, y: pos.y + diff.y }
  //   const hitbox = boxes.filter(d => d.x === next.x && d.y === next.y)
  //   const hitwall = walls.filter(d => d.x === next.x && d.y === next.y)
  //   if (hitwall.length > 0) {
  //     // box hits wall, cannot move
  //     console.log(">>> box hits wall <<<")
  //     return {move: false, boxes: boxes}
  //   } else if (hitbox.length > 0) {
  //     // box hits another box, check that one
  //     console.log(">>> box hits box <<<")
  //     const check = check_box_move( hitbox[0], boxes, walls, diff )
  //     if (check.move) { // update box list
  //       const boxes = [...check.boxes.filter(d => !(d.x === pos.x && d.y === pos.y)), next]
  //       return {move: true, boxes: boxes} 
  //     } else { // return original
  //       return {move: false, boxes: boxes}
  //     }
  //   } else {
  //     // box moves to empty space, and proceed as normal
  //     console.log(">>> box goes to empty space <<<")
  //     boxes = [...boxes.filter(d => !(d.x === pos.x && d.y === pos.y)), next]
  //     return {move: true, boxes: boxes}
  //   }
      
  // }

  // const pos = [day_15_input.robot]
  // var boxes = day_15_input.boxes
  
  // console.log(">>> start")
  
  // day_15_input.moves.forEach(d => {
  //   const curr = pos[pos.length - 1]
  //   const next = move_robot( curr, d, day_15_input.dims )
    
  //   // if next is a wall
  //   if ( day_15_input.walls.filter(d => d.x === next.x && d.y === next.y).length > 0 ) {
  //     console.log(">>> robot hits wall")
  //     pos.push( curr )
  //   // if next is a box
  //   } else if ( boxes.filter(d => d.x === next.x && d.y === next.y).length > 0 ) {
  //     console.log(">>> robot hits box")
  //     const check_out = check_box_move( next, boxes, day_15_input.walls, d )
  //     boxes = check_out.boxes
  //     check_out.move ?
  //       pos.push( next ) :
  //       pos.push( curr )
  //   // otherwise empty
  //   } else {
  //     console.log(">>> robot moves")
  //     pos.push( next )
  //   }
  // })

  // return boxes.reduce((acc, nxt) => acc + ( nxt.y*100 + nxt.x ), 0)
}


function _38(md){return(
md`### Part 2`
)}

function _day_15_part_2()
{

  // now when user hits a box, we need to check which half
  // if '[', also move the character to the RIGHT
  // if ']', also move the character to the LEFT
  // if either half of the box hits another, repeat box half check

  // when checking for box collision, direction will matter
  // up/down, only going to hit half a box
  // left/right, need to double the delta in the movement directon to check ahead of the other half of the box

  // const exinput = expand_grid(day_15_input)

  // const check_box_move = (pos, boxes, walls, diff) => {
  //   if ( diff.y === 0 ) {
  //     console.log(">>> box collision horizontal")
  //     const next = { x: pos.x + 2*diff.x, y: pos.y }
  //     const hitbox = boxes.filter(d => d.some(pos => next.x === pos.x && next.y === pos.y))
  //     const hitwall = walls.filter(d => next.x === d.x && next.y === d.y)
  //     console.log(next)
  //     if (hitwall.length > 0) {
  //       // box hits wall, cannot move
  //       console.log(">>> box hits wall <<<")
  //       return {move: false, boxes: boxes}
  //     } else if (hitbox.length > 0) {
  //       //box hits another box, check that one
  //       console.log(">>> box hits box <<<")
  //       const check = check_box_move( next, boxes, walls, diff )
  //       if (check.move) {
  //         const boxes = [
  //           ...check.boxes.filter(d => !d.some(b => pos.x === b.x && pos.y === b.y)), 
  //           [{ x: pos.x + diff.x, y: pos.y }, next]
  //         ]
  //         return {move: true, boxes: boxes}
  //       } else {
  //         return {move: false, boxes: boxes}
  //       }
  //     } else {
  //       // box moves to empty space, and proceed as normal
  //       console.log(">>> box goes to empty space <<<")
  //       boxes = [
  //         ...boxes.filter(d => !d.some(b => pos.x === b.x && pos.y === b.y)), 
  //         [{ x: pos.x + diff.x, y: pos.y }, next]
  //       ]
  //       return {move: true, boxes: boxes.map(box => box.sort((a, b) => a.x - b.x))}
  //     }
  //   } else if ( diff.y !== 0 ) {
  //     console.log(">>> box collision vertical")
  //     // vertical checks
  //     return undefined
  //   }
      
  // }

  // const pos = [exinput.exbot]
  // var boxes = exinput.exboxes
  
  // console.log(">>> start")
  
  // exinput.moves.forEach(d => {
  //   const curr = pos[pos.length - 1]
  //   const next = move_robot( curr, d, exinput.exdims )

  //   console.log("next: ", next)
    
  //   // if next is a wall
  //   if ( exinput.exwalls.filter(d => d.x === next.x && d.y === next.y).length > 0 ) {
  //     console.log(">>> robot hits wall")
  //     pos.push( curr )
  //   // if next is a box
  //   } else if ( boxes.filter(d => d.some(pos => pos.x === next.x && pos.y === next.y)).length > 0 ) {
  //     console.log(">>> robot hits box")
  //     const check_out = check_box_move( next, boxes, exinput.exwalls, d )
  //     boxes = check_out.boxes
  //     check_out.move ?
  //       pos.push( next ) :
  //       pos.push( curr )
  //   // // otherwise empty
  //   } else {
  //     console.log(">>> robot moves")
  //     pos.push( next )
  //   }
  // })

  // return exinput
}


function _40(md){return(
md`## Day 17`
)}

function _day_17_input()
{

  // 2024 <=> 117440
  const sample = `Register A: 2024
Register B: 0
Register C: 0

Program: 0,3,5,4,3,0`

  const raw = `Register A: 38610541
Register B: 0
Register C: 0

Program: 2,4,1,1,7,5,1,5,4,3,5,5,0,3,3,0`

  const parsed = sample.split('\n\n')
  const registers = [...parsed[0].match(/\d+/g)]

  return {
    a: +registers[0],
    b: +registers[1],
    c: +registers[2],
    program: [...parsed[1].matchAll(/\d+/g)].map(d => +d[0]),
    pointer: 0,
    output: []
  }
  
}


function _42(md){return(
md`### Part 1`
)}

function _day_17_part_1()
{

  // let prog_data = JSON.parse( JSON.stringify(day_17_input) )

  // while ( prog_data.pointer < prog_data.program.length ) {
  //   prog_data = execute_step( prog_data, false )
  // }
  
  // return prog_data.output.join(",")
}


function _44(md){return(
md`### Part 2`
)}

function _day_17_part_2()
{

  // feels like we need to work backwards
  // run program per usual first?

  // since programs end in (3, N) that means that register A needs to start at 0 (exit condition)
  // reverse instructions
  // pointer = 1, operand = pointer - 1

  // general steps: 
  // while a != 0 {
  //     a = a / (2 << [n]); combo
  //     b = b ^ [n]; literal 
  //     b = n % 8; combo
  //     pointer = operand; literal (a != 0)
  //     b = b ^ c; ignores
  //     [n] % 8; combo (outputs)
  //     b = a / (2 << [n]); n is combo operand
  //     c = a / (2 << [n]); n is combo operand     
  // }
  
  // part 1 w/ debugger
  // let prog_data = JSON.parse( JSON.stringify(day_17_input) )

  // while ( prog_data.pointer < prog_data.program.length ) {
  //   prog_data = execute_step( prog_data, true )
  // }

  // trouble with going backwards is that a mod operation has infinitely many inverses
  // ex: 9 % 8 = 1, but 17 % 8 = 1 too
  // so then in the form a % b = c, a = b*n + c, where n is set of positive R
  
  // looks like we might have to brute force it
  // let's at least narrow the space to try if we can
  // looks like it's constantly rewriting register A with `adv`
  //    a = floor( a / 2 ** operand ) or a = floor( a / 2 << operand ) 

  // looking at debug output, the program is structured in a loop, which repeats until a === 0
  // in each loop, a is independent of b/c, as the first steps of each program redefines b/c based on a value
  // that means we really only have to track a across iters, then recalc b/c within each iter
  // also in each iter is the operation a = floor( a / 2 ** 3 ), which means each step is a / 8 rounded down
  // I guess this means if we have to brute force, we can search a = 8*n?
  // the floor() operation makes this trickier slightly, perhaps we do a = 8*n until we have the same program length
  //   then would iterate through the n - 1:7 to get the exact number?  
  
  // return [day_17_input, day_17_part_1]
  
}


function _46(md){return(
md`## Day 18`
)}

function _day_18_input()
{
//   const sample = `5,4
// 4,2
// 4,5
// 3,0
// 2,1
// 6,3
// 2,4
// 1,5
// 0,6
// 3,3
// 2,6
// 5,1
// 1,2
// 5,5
// 2,5
// 6,5
// 1,4
// 0,4
// 6,4
// 1,1
// 6,1
// 1,0
// 0,5
// 1,6
// 2,0`

//   const raw = await FileAttachment("day_18_24.txt").text()

//   // use reverse to flip to match my [row, col]: [x, y] => [y, x] since x is dist along cols
//   const parsed = raw.split('\r\n').map(d => d.split(",").map(elem => +elem).reverse())

//   return {
//     bytes: parsed,
//     nrow: Math.max(...parsed.map(d => d[0])),
//     ncol: Math.max(...parsed.map(d => d[1]))
//   }
  
}


function _48(md){return(
md`### Part 1`
)}

function _day_18_part_1()
{

  // return path_exists(day_18_input.bytes, 71, 71, 1024)
  
}


function _50(md){return(
md`### Part 2`
)}

function _day_18_part_2()
{
  // let [l, r] = [0, day_18_input.bytes.length]

  // while ( l <= r ) {
  //   const split = Math.floor((l + r)/2)
  //   const steps = path_exists(day_18_input.bytes, 71, 71, split)
  //   steps === Infinity
  //     ? r = split - 1
  //     : l = split + 1
  // }

  // // flip back after earlier
  // return day_18_input.bytes[r].reverse()
}


function _52(md){return(
md`## Day 22`
)}

function _day_22_input()
{
//   const sample = `1
// 2
// 3
// 2024`
//   const file = await FileAttachment("day_22.txt").text()

//   const data = file
  
//   return data.split('\n').map(d => +d)
}


function _54(md){return(
md`### Part 1`
)}

function _day_22_part_1()
{
  
  // OPERATION LIST (n is secret #)
  // n*64, mix, prune
  // n/32, mix, prune
  // n*2048, mix, prune
  // mix = result ^ n
  // prune = n % 16777216
  
  // Notes
  // all operations are base 2, so we can bit shift
  // we should be able to mask everything since it's mod of a base 2 number
  
  // const process = (n) => {
  //   n = ((n << 6) ^ n) & 0xffffff // multiply by 64, then mix & prune
  //   n = ((n >>> 5) ^ n) & 0xffffff // divide (unsigned) by 32, then mix & prune
  //   n = ((n << 11) ^ n) & 0xffffff // multiply by 2048, then mix & prune
  //   return n
  // } 

  // const rep = (iters, init) => {
  //   return new Array(iters).fill(undefined).reduce((acc, nxt) => process(acc), init)
  // }
  
  // return day_22_input.map(d => rep(2000, d)).reduce((acc, nxt) => acc + nxt, 0)
}


function _56(md){return(
md`### Part 2`
)}

function _day_22_part_2()
{

  // const process = (n) => {
  //   n = ((n << 6) ^ n) & 0xffffff // multiply by 64, then mix & prune
  //   n = ((n >>> 5) ^ n) & 0xffffff // divide (unsigned) by 32, then mix & prune
  //   n = ((n << 11) ^ n) & 0xffffff // multiply by 2048, then mix & prune
  //   return n
  // } 

  // const rep2 = (iters, init) => {
  //   const res = []
  //   let prev = init % 10

  //   for (let i = 0; i < iters; i++) {
  //     init = process(init);
  //     res.push({val: init % 10, delta: (init % 10) - prev})
  //     prev = init % 10;
  //   }
    
  //   return res
  // }

  // const updateMapFirstOnly = (map, id, val) => {
  //   if ( !map.has( id ) ) {
  //     return map.set(
  //       id, 
  //       val
  //     )
  //   }
  // }

  // // What's New
  // // Each value is actually the 1s place of each secret number
  // // Then we need to search for 4 consecutive changes

  // // map of all the global sequence/value
  // const globMap = new Array()

  // // iterate through each, and upadte map with all sequence/value sets
  // day_22_input.forEach((number) => {
  //   const seqs = rep2(2000, number)

  //   // need monkey-specific map since we only want first occurrence from each monkey
  //   let monkMap = new Map()
    
  //   // init
  //   let deltas = seqs.slice(0, 4).map(d => d.delta)
  //   let value = seqs[3].val
  //   updateMapFirstOnly(monkMap, deltas.join(''), value)

  //   // for loop to repeat across all others
  //   // start at i = 4 since we already covered the 1st
  //   for (let i = 4; i < seqs.length; i++) {
  //     // append next delta and drop 1st (old)
  //     deltas.push( seqs[i].delta )
  //     deltas.shift()

  //     // update map value
  //     updateMapFirstOnly(monkMap, deltas.join(''), seqs[i].val)      
  //   }

  //   globMap.push(monkMap)    
  // })

  // // function to merge maps with summation
  // function mergeMapsSum(a, b) {
  //   // copy
  //   const merged = new Map(a)
  //   // iterate each based on existence
  //   b.forEach((value, key) => {
  //     if (merged.has(key)) {
  //       merged.set(key, merged.get(key) + value) 
  //     } else {
  //       merged.set(key, value)
  //     }
  //   })
  //   return merged
  // }

  // return [...globMap.reduce((acc, nxt) => mergeMapsSum(acc, nxt))].sort((a, b) => b[1] - a[1])[0][1]
}


function _58(md){return(
md`## Day 24`
)}

function _day_24_input()
{
//   const sample = `x00: 0
// x01: 1
// x02: 0
// x03: 1
// x04: 0
// x05: 1
// y00: 0
// y01: 0
// y02: 1
// y03: 1
// y04: 0
// y05: 1

// x00 AND y00 -> z05
// x01 AND y01 -> z02
// x02 AND y02 -> z01
// x03 AND y03 -> z03
// x04 AND y04 -> z04
// x05 AND y05 -> z00`

//   const file = await FileAttachment("day_24.txt").text()
  
//   const data = file
//   const inits = {}

//   data.split('\n\n')[0].split('\n').forEach(d => {
//     const parts = d.split(': ')
//     inits[ parts[0] ] = +parts[1]
//   })

//   return [
//     inits,
//     data.split('\n\n')[1].split('\n').map(d => {
//       const [g1, op, g2, res] = d.split(/\s/).filter(elem => elem !== "->")
//       return {g1: g1, g2: g2, op: op, res: res}
//     })
//   ]
}


function _60(md){return(
md`### Part 1`
)}

function _day_24_part_1()
{
  // // split up
  // let [vals, ops] = JSON.parse( JSON.stringify( day_24_input ) )

  // // loop through until no more available operations
  // while (ops.length > 0) {
  //   // create mask of available gates
  //   const op_mask = ops.map(d => {
  //     const names = Object.keys(vals)
  //     return names.includes(d.g1) && names.includes(d.g2)
  //   })

  //   // do logic ops
  //   ops.filter((d, i) => op_mask[i]).forEach(d => {
  //     const out = d.op === "AND" ?
  //         vals[d.res] = vals[d.g1] & vals[d.g2] :
  //       d.op === "OR" ?
  //         vals[d.res] = vals[d.g1] | vals[d.g2] :
  //       d.op === "XOR" ?
  //         vals[d.res] = vals[d.g1] ^ vals[d.g2] : null
  //   })

  //   // reduce remaining ops left
  //   ops = ops.filter((d, i) => !op_mask[i])
  // }

  // // get only z values, sort alphabetically, then accumulate to form base 2 number
  // const zs = Object.keys(vals).filter(d => d.match(/^z[0-9]{2}/g) != undefined).sort().reduce((acc, nxt) => vals[nxt]+acc, '')

  // // parse once complete
  // return parseInt(zs, 2)
}


function _62(md){return(
md`### Part 2`
)}

function _63()
{
  // const direct_and = day_24_part_2.and.map(d => d.res).filter(d => d !== "mjh").sort(),
  //   indirect_and = day_24_part_2.ind_and.map(d => d.res).sort()
  // const or = day_24_part_2.or

  // index 34 doesn't match
  // return or.map(d => {
  //    return (direct_and.includes(d.g1) && indirect_and.includes(d.g2)) || (indirect_and.includes(d.g1) && direct_and.includes(d.g2))
  // })

  // g1 missing from both direct/indirect ANDs
  // return [
  //   // g1 checks
  //   direct_and.includes(or[34].g1) || indirect_and.includes(or[34].g1),
  //   // g2 checks
  //   direct_and.includes(or[34].g2) || indirect_and.includes(or[34].g2)
  // ]

  // RVC
  // return or[34]

  // RVC is currently the output of x31 XOR y31
  // this means that it needs to be used in indirect XOR and indirect AND, not OR
  // indirect XOR for z31 is {g1: "csf", g2: "rrs", op: "XOR", res: "z31"}
  // 'csf' is found in OR {g1: "fqm", g2: "twt", op: "OR", res: "csf"}, which means it's a carry in
  // so 'rrs' is an invalid direct XOR, it's a direct AND {g1: "x31", g2: "y31", op: "AND", res: "rrs"}
}


function _day_24_part_2()
{
  // // split up 
  // let [vals, ops] = JSON.parse( JSON.stringify( day_24_input ) )

  // // rules
  // // - direct XOR = intermediate half sum
  // // - direct AND = intermediate direct carry
  // // - indirect XOR = final sum, made up of direct XOR and Carry-in from previous stage 
  // // - indirect AND = propagated carry term, made up of direct XOR and Carry-in from previous stage
  // // - OR = Carry-out of stage, made up of direct AND and indirect AND

  // // 

  // // FULL ADDER
  
  // // function to filter on input letter and return binary constructed val
  // // LSB returned first
  // const collect_convert_binary = (bits, prefix) => {
  //   const r = RegExp(`^${prefix}[0-9]{2}`)
  //   return Object.keys(bits)
  //     .filter(d => d.match(r) != undefined)
  //     .sort()
  //     .map(elem => bits[elem])
  // }

  // // function to do a full adder operation
  // // returns Z number in same array form
  // const full_adder = ([n1, n2]) => {
  //   // init vars
  //   let Cin = 0, Cout = 0, sum = 0    
  //   const output = new Array(n1.length + 1).fill(0)

  //   // iterate over each and perform ops
  //   for (let i = 0; i < n1.length; i++) {
  //     sum = (n1[i] ^ n2[i]) ^ Cin
  //     Cout = (n1[i] & n2[i]) | (Cin & (n1[i] ^ n2[i]))
  //     output[i] = sum
  //     Cin = Cout
  //   }
  //   output[output.length-1] = Cin
  //   return output
  // }

  // const nums = [
  //   collect_convert_binary(vals, 'x'),
  //   collect_convert_binary(vals, 'y')
  // ]
  // // full adder is working, so now I can compare full adder vs the direction-based total
  // // return [ nums[0], nums[1], full_adder(nums) ].map(d => parseInt(d.reverse().join(''), 2)) 

  // // UPDATE SWAPS
  // // manual changes
  // const swaps = {
  //   z24: 'vcg',
  //   vcg: 'z24',
    
  //   z09: 'rkf',
  //   rkf: 'z09',

  //   z20: 'jgb',
  //   jgb: 'z20',

  //   rvc: 'rrs',
  //   rrs: 'rvc'
  // }

  // // init
  // const new_ops = []
  // let output

  // // change based on swaps
  // for (const op of ops) {
  //   output = swaps[op.res] ? 
  //     swaps[op.res] :
  //     op.res
  //   new_ops.push({
  //     g1: op.g1,
  //     g2: op.g2, 
  //     op: op.op, 
  //     res: output
  //   })
  // }

  // const gate_and = [],
  //   gate_xor = [],
  //   gate_and_indirect = [],
  //   gate_xor_indirect = [],
  //   gate_or = []

  // new_ops.forEach((d, i) => {
  //   if ( d.op === "AND" && (d.g1.indexOf("x") == 0 || d.g2.indexOf("x") == 0) ) gate_and.push(d)
  //   if ( d.op === "XOR" && (d.g1.indexOf("x") == 0 || d.g2.indexOf("x") == 0) ) gate_xor.push(d)
  //   if ( d.op === "AND" && !d.g1.startsWith("x") && !d.g2.startsWith("x") ) gate_and_indirect.push(d)
  //   if ( d.op === "XOR" && !d.g1.startsWith("x") && !d.g2.startsWith("x") ) gate_xor_indirect.push(d)
  //   if ( d.op === "OR" ) gate_or.push(d)
  // })

  // // sort all ANDs and XORs with DIRECT inputs
  // gate_and.sort((a, b) => a.g1.localeCompare(b.g1))
  // gate_xor.sort((a, b) => a.g1.localeCompare(b.g1))

  // // sort all ANDs and XORs with INDIRECT inputs
  // gate_and_indirect.sort((a, b) => a.g1.localeCompare(b.g1))
  // gate_xor_indirect.sort((a, b) => a.g1.localeCompare(b.g1))

  // // sort all ORs
  // gate_or.sort((a, b) => a.g1.localeCompare(b.g1))

  // // return {and: gate_and, ind_and: gate_and_indirect, xor: gate_xor, ind_xor: gate_xor_indirect, or: gate_or}
  
  // // ITERATE THROUGH 
  // ops = new_ops
  // // loop through until no more available operations
  // while (ops.length > 0) {
  //   // create mask of available gates
  //   const op_mask = ops.map(d => {
  //     const names = Object.keys(vals)
  //     return names.includes(d.g1) && names.includes(d.g2)
  //   })

  //   // do logic ops
  //   ops.filter((d, i) => op_mask[i]).forEach(d => {
  //     const out = d.op === "AND" ?
  //         vals[d.res] = vals[d.g1] & vals[d.g2] :
  //       d.op === "OR" ?
  //         vals[d.res] = vals[d.g1] | vals[d.g2] :
  //       d.op === "XOR" ?
  //         vals[d.res] = vals[d.g1] ^ vals[d.g2] : null
  //   })

  //   // reduce remaining ops left
  //   ops = ops.filter((d, i) => !op_mask[i])
  // }

  // // get only z values, sort alphabetically, then accumulate to form base 2 number
  // const zs = Object.keys(vals).filter(d => d.match(/^z[0-9]{2}/g) != undefined).sort().reduce((acc, nxt) => vals[nxt]+acc, '')

  // // matches!
  // // return [
  // //   parseInt( full_adder(nums).reverse().join(''), 2 ),
  // //   parseInt( zs, 2 ),
  // //   parseInt( full_adder(nums).reverse().join(''), 2 ) === parseInt( zs, 2 )
  // // ]

  // return Object.keys(swaps).sort().join(",")
}


function _65(md){return(
md`## Day 25`
)}

function _day_25_input()
{

//   const sample = `#####
// .####
// .####
// .####
// .#.#.
// .#...
// .....

// #####
// ##.##
// .#.##
// ...##
// ...#.
// ...#.
// .....

// .....
// #....
// #....
// #...#
// #.#.#
// #.###
// #####

// .....
// .....
// #.#..
// ###..
// ###.#
// ###.#
// #####

// .....
// .....
// .....
// #....
// #.#..
// #.#.#
// #####`

//   let input = await FileAttachment("day_25.txt").text()
//   input = input.replaceAll(/\r/g, '')
  
//   return input.split('\n\n').map(d => {
//     const rep = d.replace(/[#.\n]/g, foo => foo === '#' ? '1' : foo === '.' ? '0' : '')
//     return {
//       type: [...rep.matchAll(/^1{5}/g)].length > 0 ?
//         "lock" : "key",
//       enc: parseInt( rep, 2) // can drop first row indicator
//     }
//   })
}


function _67(md){return(
md`### Part 1`
)}

function _day_25_part_1()
{
  // const keys = day_25_input.filter(d => d.type === "key"),
  //   locks = day_25_input.filter(d => d.type === "lock")

  // const combos = []
  // locks.forEach((lock, l_i) => {
  //   keys.forEach((key, k_i) => {
  //     combos.push([ l_i+'|'+k_i, lock.enc & key.enc ])
  //   })
  // })
  // return combos.filter(d => d[1] === 0).length
}


function _69(md){return(
md`### Part 2`
)}

function _70(md){return(
md`## Appendix`
)}

function _dirs(){return(
[
  [-1, 0], // up
  [0, 1], // right
  [1, 0], // down
  [0, -1], // left
]
)}

function _72(md){return(
md`### Day 8`
)}

function _pairwise(){return(
function pairwise(arrays, dupes = false) {
  if (arrays.length === 0) return []
  const [first, ...rest] = arrays
  const end = pairwise(rest)
  const other = end.map(([first2, rest2]) => {
    return dupes
      ? [first2, [first, ...rest2]]
      : [first2, [...rest2]]
  }) 
  return [[first, rest], ...other]
}
)}

function _find_antinodes(){return(
function find_antinodes(a, b, n) {
    const slope = [ a[0] - b[0], a[1] - b[1] ]
    return [
      [ a[0] + n*slope[0], a[1] + n*slope[1] ],
      [ b[0] - n*slope[0], b[1] - n*slope[1] ]
    ]
  }
)}

function _75(md){return(
md`### Day 9`
)}

function _partition(){return(
function partition(disk_map) {
  const disk = []
  for (let i = 0; i < disk_map.length; i++) {
    if (i % 2 === 0) {
      for (let j = 0; j < disk_map[i]; j++) disk.push( String(i / 2) )
    } else {
      for (let k = 0; k < disk_map[i]; k++) disk.push('.')
    }
  }
  return disk
}
)}

function _77(md){return(
md`### Day 11`
)}

function _stone_split(){return(
function stone_split(stone) {
  if ( stone === 0 ) {
    return [1]
  } else if ( String(stone).length % 2 === 0 ) {
    const stone_len = String(stone).length
    return [ +String(stone).slice(0, stone_len / 2),
             +String(stone).slice(stone_len / 2, stone_len)]
  } else {
    return [stone * 2024]
  }
}
)}

function _79(md){return(
md`### Day 12`
)}

function _mask(){return(
([r, c]) => {
  return (r << 8 | c)
}
)}

function _unmask(){return(
(num) => {
  return [ num >> 8 & 0xFF, num & 0xFF ]
}
)}

function _find_region(mask){return(
(grid, [r, c]) => {
    const neighbors = [
      [-1, 0], // up
      [0, 1], // right
      [1, 0], // down
      [0, -1] // left
    ]
    
    // to keep unique coords
    const region = new Set()

    // add current cell to region
    region.add( mask([r, c]) )

    // get current value
    const cell = grid[r][c]

    // to store cells we haven't checked, init with start
    const buffer = [[r, c]]

    // while cells to still check
    while (buffer.length > 0) {

      // get last cell in buffer
      const [pr, pc] = buffer.pop()

      // map through each neighbor and see if they qualify
      const include = neighbors.slice().map(n => [ pr + n[0], pc + n[1] ]) // get coord
        .filter( ([row, col]) => row >= 0 && col >= 0 && row < grid.length && col < grid[0].length) // in-bounds
        ?.filter( ([row, col]) => grid[row][col] === cell) // value equal
        ?.filter( ([row, col]) => !region.has( mask([row, col]) ) ) // not visited

      // if any remain, push each into the region Set and buffer to visit next
      include.forEach( ([ir, ic]) => {
        region.add( mask([ir, ic]) )
        buffer.push( [ir, ic] )
      })
    }

    // return Set
    return region
  }
)}

function _count_perimeter(){return(
(grid, [r, c]) => {
  const neighbors = [
    [-1, 0], // up
    [0, 1], // right
    [1, 0], // down
    [0, -1] // left
  ]
  const val = grid[r][c]
  let perimeter = 0
  neighbors.forEach(coord => {
    const nc = grid[ r + coord[0] ]?.[ c + coord[1] ]
    if (nc !== val || nc == undefined) perimeter ++
  })
  return perimeter
}
)}

function _corners(){return(
[
    [ [0, -1], [-1, -1], [-1, 0] ], // top left
    [ [-1, 0], [-1, 1], [0, 1] ], // top right
    [ [0, 1], [1, 1], [1, 0] ], // bottom right
    [ [1, 0], [1, -1], [0, -1] ] // bottom left
  ]
)}

function _count_sides(d3){return(
(grid, [r, c], neighbors) => {
  const val = grid[r][c]

  const neighbors_equal = neighbors.map(([cr, cc]) => {
    const curr = grid[cr + r]?.[cc + c]
    return curr === val
  })

  return d3.sum(neighbors_equal) === 0
    ? 3 // no neighbors equal means convex corner (x3 for weighting)
    : d3.sum(neighbors_equal) == 2
    ? 1 // 2 neighbors equal is concave corner (will be counted 3x)
    : d3.sum(neighbors_equal) === 1 && neighbors_equal[1]
    ? 3 // 1 neighbor and middle means it's where 2 convex meet (x3 for weighting)
    : 0 // else not a corner
}
)}

function _86(md){return(
md`### Day 13`
)}

function _solve_system(){return(
(params, offset = 0) => {
  const [ax, ay, bx, by, fx, fy] = params

  // offset for part 2
  const adjx = fx + offset
  const adjy = fy + offset
  
  // System of Equations
  // ax + bx = fx
  // ay + by = fy
  
  // Cramer's Rule
  const det = ax*by - ay*bx
  const dx = adjx*by - adjy*bx
  const dy = ax*adjy - ay*adjx
  const x = dx / det
  const y = dy / det

  return x > 0 && Number.isInteger(x) && y > 0 && Number.isInteger(y)
    ? [x, y]
    : undefined
}
)}

function _88(md){return(
md`### Day 14`
)}

function _move_bots(){return(
(bots, dims, n) => {

  // copy bots
 let new_bots = JSON.parse(JSON.stringify(bots))

  // for n steps, move each bot
  for (let i = 0; i < n; i++) {
    // for each have to add the dimensions to the sum in order to account for negative vectors
    // will get cancelled out with remainder division anyway in the positive case
    new_bots.forEach(b => {
      // x pos = remainder of (ncol + current x + dx/step)/ncol
      b.x = (dims.ncol + b.x + b.vx) % dims.ncol
      // y pos = remainder of (nrow + current y + dy/step)/nrow
      b.y = (dims.nrow + b.y + b.vy) % dims.nrow
    })
  }
  
  return new_bots
}
)}

function _quad_score(){return(
(bots, dims) => {
  // calc quad splits
  const [midrow, midcol] = [ (dims.nrow - 1)/2, (dims.ncol - 1)/2 ]
  let [q1, q2, q3, q4] = [0, 0, 0, 0]
  // for every bot, check coords and assign quad appropriately
  bots.forEach(b => {
    q1 += b.x > midcol && b.y > midrow ? 1 : 0
    q2 += b.x < midcol && b.y > midrow ? 1 : 0
    q3 += b.x < midcol && b.y < midrow ? 1 : 0
    q4 += b.x > midcol && b.y < midrow ? 1 : 0
  })
  return [q1, q2, q3, q4]
}
)}

function _92(md){return(
md`### Day 15`
)}

function _expand_grid(){return(
(input) => {
    input.exgrid = input.grid.join("\n")
      .replaceAll(/#/g, "##")
      .replaceAll(/O/g, "[]")
      .replaceAll(/\./g, "..")
      .replaceAll(/@/g, "@.")
      .split("\n")
    input.exdims = { x: input.exgrid[0].length, y: input.exgrid.length }
    input.exwalls = [...input.exgrid.join("").matchAll(/#/g)].map(d => d.index).map(charpos => {
      return { x: charpos % input.exdims.x, y: Math.floor(charpos / input.exdims.x) }
    })
    input.exbot = [...input.exgrid.join('').matchAll(/@/g)].map(char => {
      return { x: char.index % input.exdims.x, y: Math.floor(char.index / input.exdims.x) }
    })[0]
    input.exboxes = [...input.exgrid.join('').matchAll(/\[\]/g)].map(d => d.index).map(l_charpos => {
      return [l_charpos, l_charpos + 1].map(d => {
        return {x: d % input.exdims.x, y: Math.floor(d / input.exdims.x)}
      })
    })
    return input
  }
)}

function _move_robot(){return(
(pos, move, dims) => {
    return {
      x: (dims.x + pos.x + move.x) % dims.x, 
      y: (dims.y + pos.y + move.y) % dims.y
    }
  }
)}

function _95(md){return(
md`### Day 17`
)}

function _execute_step(){return(
(cp, debug = false) => {
  
  const operation = cp.program[cp.pointer]
  const operand = cp.program[cp.pointer + 1]
    
  const combo_operand = (operand, program) => {
    return operand < 4 
      ? operand
      : operand === 4
      ? program.a
      : operand === 5
      ? program.b
      : operand === 6
      ? program.c
      : NaN
  }
  
  const ndv = (operand, program, store, debug) => {
    if (debug) {
      console.log(['a', 'b', 'c'][store], ' = floor(', program.a, " / 2 ** ", combo_operand(operand, program), ")")
    }
    const store_val = Math.floor( program.a / (2 ** combo_operand(operand, program) ) )
    if (store === 0) program.a = store_val
    if (store === 1) program.b = store_val
    if (store === 2) program.c = store_val
    
    return program
  }

  const bxl = (operand, program, debug) => {
    if (debug) console.log("b = ", program.b, " ^ ", operand)
    program.b = program.b ^ operand
    return program
  }

  const bst = (operand, program, debug) => {
    if (debug) console.log('b = ', combo_operand(operand, program), ' % 8')
    program.b = combo_operand(operand, program) % 8
    return program
  }

  const jnz = (operand, program, debug) => {
    if ( program.a === 0 ) return program
    if (debug) console.log("pointer = ", operand)
    program.pointer = operand
    return program
  }

  const bxc = (operand, program, debug) => { // ignores operand
    if (debug) console.log("b = ", program.b, ' ^ ', program.c)
    program.b = program.b ^ program.c
    return program
  }

  // all values at end of program need to be comma separated string
  const out = (operand, program, debug) => {
    const out_val = combo_operand(operand, program) % 8
    if (debug) console.log('output = ', combo_operand(operand, program), ' % 8')
    program.output.push(out_val)
    return program
  }

  cp.pointer = cp.pointer + 2

  return operation === 0
    ? ndv(operand, cp, 0, debug)
    : operation === 1
    ? bxl(operand, cp, debug)
    : operation === 2
    ? bst(operand, cp, debug)
    : operation === 3
    ? jnz(operand, cp, debug)
    : operation === 4
    ? bxc(operand, cp, debug)
    : operation === 5
    ? out(operand, cp, debug)
    : operation === 6
    ? ndv(operand, cp, 1, debug)
    : operation === 7
    ? ndv(operand, cp, 2, debug)
    : undefined
}
)}

function _97(md){return(
md`### Day 18`
)}

function _build_grid(){return(
(nrow, ncol, fill) => {
  return new Array(nrow).fill(0).map(d => new Array(ncol).fill(fill))
}
)}

function _path_exists(build_grid,dirs){return(
(bytes, nrow, ncol, n = Infinity) => {

  // build grid and fill with valid locations
  const valid = build_grid(nrow, ncol, true)
  
  // fill with false where there is obstacle
  // have to slice to match the example (12 steps only)
  bytes.slice(0, n).forEach( ([r, c]) => valid[r][c] = false)

  // build cost grid
  const cost = build_grid(nrow, ncol, Infinity)
  cost[0][0] = 0 // start

  // temp store
  const buffer = [[0, 0]]

  // BFS
  while (buffer.length > 0) {
    const [r, c] = buffer.shift()
    dirs.forEach( ([dr, dc]) => {
      const [nr, nc] = [ r + dr, c + dc ]
      if ( valid[nr]?.[nc] && cost[nr]?.[nc] > cost[r][c] + 1 ) {
        cost[nr][nc] = cost[r][c] + 1
        buffer.push( [nr, nc] )
      }
    })
  }

  return cost.at(-1).at(-1)
}
)}

export default function define(runtime, observer) {
  const main = runtime.module();
  main.variable(observer()).define(["md"], _1);
  main.variable(observer()).define(["md"], _2);
  main.variable(observer("input_10")).define("input_10", _input_10);
  main.variable(observer()).define(["md"], _4);
  main.variable(observer("day_10_part_1")).define("day_10_part_1", _day_10_part_1);
  main.variable(observer()).define(["md"], _6);
  main.variable(observer("day_10_part_2")).define("day_10_part_2", _day_10_part_2);
  main.variable(observer()).define(["md"], _8);
  main.variable(observer("input_11")).define("input_11", _input_11);
  main.variable(observer()).define(["md"], _10);
  main.variable(observer("day_11_part_1")).define("day_11_part_1", _day_11_part_1);
  main.variable(observer()).define(["md"], _12);
  main.variable(observer("day_11_part_2")).define("day_11_part_2", _day_11_part_2);
  main.variable(observer()).define(["md"], _14);
  main.variable(observer("input_12")).define("input_12", _input_12);
  main.variable(observer()).define(["md"], _16);
  main.variable(observer("day_12_part_1")).define("day_12_part_1", _day_12_part_1);
  main.variable(observer()).define(["md"], _18);
  main.variable(observer("day_12_part_2")).define("day_12_part_2", _day_12_part_2);
  main.variable(observer()).define(["md"], _20);
  main.variable(observer("day_13_input")).define("day_13_input", _day_13_input);
  main.variable(observer()).define(["md"], _22);
  main.variable(observer("day_13_part_1")).define("day_13_part_1", _day_13_part_1);
  main.variable(observer()).define(["md"], _24);
  main.variable(observer("day_13_part_2")).define("day_13_part_2", _day_13_part_2);
  main.variable(observer()).define(["md"], _26);
  main.variable(observer("day_14_input")).define("day_14_input", _day_14_input);
  main.variable(observer()).define(["md"], _28);
  main.variable(observer("day_14_part_1")).define("day_14_part_1", _day_14_part_1);
  main.variable(observer()).define(["md"], _30);
  main.variable(observer("day_14_part_2")).define("day_14_part_2", _day_14_part_2);
  main.variable(observer()).define(_32);
  main.variable(observer()).define(_33);
  main.variable(observer()).define(["md"], _34);
  main.variable(observer("day_15_input")).define("day_15_input", _day_15_input);
  main.variable(observer()).define(["md"], _36);
  main.variable(observer("day_15_part_1")).define("day_15_part_1", _day_15_part_1);
  main.variable(observer()).define(["md"], _38);
  main.variable(observer("day_15_part_2")).define("day_15_part_2", _day_15_part_2);
  main.variable(observer()).define(["md"], _40);
  main.variable(observer("day_17_input")).define("day_17_input", _day_17_input);
  main.variable(observer()).define(["md"], _42);
  main.variable(observer("day_17_part_1")).define("day_17_part_1", _day_17_part_1);
  main.variable(observer()).define(["md"], _44);
  main.variable(observer("day_17_part_2")).define("day_17_part_2", _day_17_part_2);
  main.variable(observer()).define(["md"], _46);
  main.variable(observer("day_18_input")).define("day_18_input", _day_18_input);
  main.variable(observer()).define(["md"], _48);
  main.variable(observer("day_18_part_1")).define("day_18_part_1", _day_18_part_1);
  main.variable(observer()).define(["md"], _50);
  main.variable(observer("day_18_part_2")).define("day_18_part_2", _day_18_part_2);
  main.variable(observer()).define(["md"], _52);
  main.variable(observer("day_22_input")).define("day_22_input", _day_22_input);
  main.variable(observer()).define(["md"], _54);
  main.variable(observer("day_22_part_1")).define("day_22_part_1", _day_22_part_1);
  main.variable(observer()).define(["md"], _56);
  main.variable(observer("day_22_part_2")).define("day_22_part_2", _day_22_part_2);
  main.variable(observer()).define(["md"], _58);
  main.variable(observer("day_24_input")).define("day_24_input", _day_24_input);
  main.variable(observer()).define(["md"], _60);
  main.variable(observer("day_24_part_1")).define("day_24_part_1", _day_24_part_1);
  main.variable(observer()).define(["md"], _62);
  main.variable(observer()).define(_63);
  main.variable(observer("day_24_part_2")).define("day_24_part_2", _day_24_part_2);
  main.variable(observer()).define(["md"], _65);
  main.variable(observer("day_25_input")).define("day_25_input", _day_25_input);
  main.variable(observer()).define(["md"], _67);
  main.variable(observer("day_25_part_1")).define("day_25_part_1", _day_25_part_1);
  main.variable(observer()).define(["md"], _69);
  main.variable(observer()).define(["md"], _70);
  main.variable(observer("dirs")).define("dirs", _dirs);
  main.variable(observer()).define(["md"], _72);
  main.variable(observer("pairwise")).define("pairwise", _pairwise);
  main.variable(observer("find_antinodes")).define("find_antinodes", _find_antinodes);
  main.variable(observer()).define(["md"], _75);
  main.variable(observer("partition")).define("partition", _partition);
  main.variable(observer()).define(["md"], _77);
  main.variable(observer("stone_split")).define("stone_split", _stone_split);
  main.variable(observer()).define(["md"], _79);
  main.variable(observer("mask")).define("mask", _mask);
  main.variable(observer("unmask")).define("unmask", _unmask);
  main.variable(observer("find_region")).define("find_region", ["mask"], _find_region);
  main.variable(observer("count_perimeter")).define("count_perimeter", _count_perimeter);
  main.variable(observer("corners")).define("corners", _corners);
  main.variable(observer("count_sides")).define("count_sides", ["d3"], _count_sides);
  main.variable(observer()).define(["md"], _86);
  main.variable(observer("solve_system")).define("solve_system", _solve_system);
  main.variable(observer()).define(["md"], _88);
  main.variable(observer("move_bots")).define("move_bots", _move_bots);
  main.variable(observer("quad_score")).define("quad_score", _quad_score);
  const child1 = runtime.module(define1);
  main.import("Scrubber", child1);
  main.variable(observer()).define(["md"], _92);
  main.variable(observer("expand_grid")).define("expand_grid", _expand_grid);
  main.variable(observer("move_robot")).define("move_robot", _move_robot);
  main.variable(observer()).define(["md"], _95);
  main.variable(observer("execute_step")).define("execute_step", _execute_step);
  main.variable(observer()).define(["md"], _97);
  main.variable(observer("build_grid")).define("build_grid", _build_grid);
  main.variable(observer("path_exists")).define("path_exists", ["build_grid","dirs"], _path_exists);
  return main;
}
