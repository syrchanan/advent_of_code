module aoc_2025

# load all functions from src/modules/*.jl
dir::String = joinpath(@__DIR__, "modules")
filepaths::Vector{String} = readdir(dir; join=true)
mods::Vector{String} = filter(f -> endswith(f, ".jl"), filepaths)
include.(mods)

# Day 01 ----
println("Day 01")
println("Part 1: ", day_01.part1(joinpath(@__DIR__, "data", "01.txt")))
println("Part 2: ", day_01.part2(joinpath(@__DIR__, "data", "01.txt")))

# Day 02 ----
println("Day 02")
println("Part 1: ", day_02.part1(joinpath(@__DIR__, "data", "02.txt")))
println("Part 2: ", day_02.part2(joinpath(@__DIR__, "data", "02.txt")))

# Day 03 ----
println("Day 03")
println("Part 1: ", day_03.part1(joinpath(@__DIR__, "data", "03.txt")))
println("Part 2: ", day_03.part2(joinpath(@__DIR__, "data", "03.txt")))

# Day 04 ----
println("Day 04")
println("Part 1: ", day_04.part1(joinpath(@__DIR__, "data", "04.txt")))
println("Part 2: ", day_04.part2(joinpath(@__DIR__, "data", "04.txt")))

end # module aoc_2025