module day_03

function parse_input(filepath::String)::Vector{Vector{Int}}
  raw = readlines(filepath)
  return [parse.(Int, split(line, "")) for line in raw]
end

# Part 1 ----

function get_joltage(battery::Vector{Int})::Int
  (val, pos) = findmax(battery[1:end-1])
  (val2, _) = findmax(battery[pos+1:end])
  return parse(Int, string(val, val2))
end

function part1(filepath::String)::Int
  raw = parse_input(filepath)
  return get_joltage.(raw) |> sum
end

# Part 2 ----

function get_12_joltage(battery::Vector{Int}, len::Int)::Int
  out = []
  drop = length(battery) - len
  for cell in battery
    while length(out) > 0 && drop > 0 && cell > out[end]
      pop!(out)
      drop -= 1
    end
    push!(out, cell)
  end
  return parse(Int, join(out[1:len], ""))
end

function part2(filepath::String)::Int
  raw = parse_input(filepath)
  return map(line -> get_12_joltage(line, 12), raw) |> sum
end

end # module day_03