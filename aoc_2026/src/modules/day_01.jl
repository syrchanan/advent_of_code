module day_01

function parse_input(filepath::String)
    lines = readlines(filepath) .|> (n -> tryparse(Int, n))
    return Dict(x => count(==(x), lines) for x in unique(lines)) |>
        collect |>
        (c -> sort(c, by=last, rev=true)) .|>
        first
end

# Part 1 ----

function part1(filepath::String, n::Int)
    input = parse_input(filepath)
    return input |>
        (s -> s[begin:n]) |>
        prod
end

# Part 2 ----

function part2(filepath::String, n::Int)
    input = parse_input(filepath)
    return input |>
        (s -> s[(end-n+1):end]) |>
        prod
end

end # module day_01
