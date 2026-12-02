module aoc_2025

# load all functions from src/modules/*.jl
dir::String = joinpath(@__DIR__, "modules")
filepaths::Vector{String} = readdir(dir; join=true)
mods::Vector{String} = filter(f -> endswith(f, ".jl"), filepaths)
include.(mods)

# # Day 01 ----
# println("Day 01")
# println("Part 1: ", day_01.part1(joinpath(@__DIR__, "data", "01.txt")))
# println("Part 2: ", day_01.part2(joinpath(@__DIR__, "data", "01.txt")))

# # Day 02 ----
# println("Day 02")
# println("Part 1: ", day_02.part1(joinpath(@__DIR__, "data", "02.txt")))
# println("Part 2: ", day_02.part2(joinpath(@__DIR__, "data", "02.txt")))

# # Day 03 ----
# println("Day 03")
# println("Part 1: ", day_03.part1(joinpath(@__DIR__, "data", "03.txt")))
# println("Part 2: ", day_03.part2(joinpath(@__DIR__, "data", "03.txt")))

# # Day 04 ----
# println("Day 04")
# println("Part 1: ", day_04.part1(joinpath(@__DIR__, "data", "04.txt")))
# println("Part 2: ", day_04.part2(joinpath(@__DIR__, "data", "04.txt")))

# # Day 05 ----
# println("Day 05")
# println("Part 1: ", day_05.part1(joinpath(@__DIR__, "data", "05.txt")))
# println("Part 2: ", day_05.part2(joinpath(@__DIR__, "data", "05.txt")))

# # Day 06 ----
# println("Day 06")
# println("Part 1: ", day_06.part1(joinpath(@__DIR__, "data", "06.txt")))
# println("Part 2: ", day_06.part2(joinpath(@__DIR__, "data", "06.txt")))

# Day 07 ----
# println("Day 07")
# println("Part 1: ", day_07.part1(joinpath(@__DIR__, "data", "07.txt")))
# println("Part 2: ", day_07.part2(joinpath(@__DIR__, "data", "07.txt")))

# # Day 08 ----
# println("Day 08")
# println("Part 1: ", day_08.part1(joinpath(@__DIR__, "data", "08.txt")))
# println("Part 2: ", day_08.part2(joinpath(@__DIR__, "data", "08.txt")))

# # Day 09 ----
# println("Day 09")
# println("Part 1: ", day_09.part1(joinpath(@__DIR__, "data", "09.txt")))
# println("Part 2: ", day_09.part2(joinpath(@__DIR__, "data", "09.txt")))

end # module aoc_2025