module day_06

filepath = "aoc_2025/src/data/06_sample.txt"

function parse_input(filepath::String)::Matrix{String}
  lines = readlines(filepath)
  raw = strip.(lines) .|> (d -> split(d, r"\s+"))
  return reduce(hcat, raw)
end

function reorder_operand(mat::Matrix{SubString{String}})::Vector{String}
  op = mat[:, end] |> join
  nums = mat[:, begin:end-1] |> (d -> mapslices(join, d; dims=2)) |> vec
  return [nums..., op] .|> string .|> strip
end

function parse_input2(filepath::String)::Vector{Vector{String}}
  lines = readlines(filepath)
  raw = split.(lines, "") |> (d -> reduce(hcat, d))
  blanks = map(row -> all(x -> x == " ", row), eachrow(raw)) |> findall
  submats = [raw[i:j, :] for (i, j) in zip([1; blanks .+ 1], [blanks .- 1; size(raw, 1)])]
  return reorder_operand.(submats)
end

# Part 1 ----

function cephalopod_math(mat::Matrix{String})::Int
  total = 0
  for row in eachrow(mat)
    if row[end] === "*"
      total += parse.(Int, row[begin:end-1]) |> prod
    elseif row[end] === "+"
      total += parse.(Int, row[begin:end-1]) |> sum
    else
      error("Unknown operation: $(row[end])")
    end
  end
  return total
end

function part1(filepath::String)::Int
  raw = parse_input(filepath)
  return cephalopod_math(raw)
end

# Part 2 ----

function cephalopod_math2(row::Vector{Vector{String}})::Int
  total = 0
  for i in eachindex(row)
    if row[i][end] === "*"
      total += parse.(Int, row[i][begin:end-1]) |> prod
    elseif row[i][end] === "+"
      total += parse.(Int, row[i][begin:end-1]) |> sum
    else
      error("Unknown operation: $(row[i][end])")
    end
  end
  return total
end

function part2(filepath::String)::Int
  raw = parse_input2(filepath)
  return cephalopod_math2(raw)
end

end # module day_06