module day_02

function parse_input(filepath::String)::Vector{Vector{Int}}
  raw::String = readline(filepath)
  matches::Vector{RegexMatch{String}} = [match(r"(\d+)-(\d+)", ids) for ids in split(raw, ",")]
  return [parse.(Int, m.captures) for m in matches]
end

# Part 1 ----

function is_repeat(i::Int)::Bool
  s::String = string(i)
  length(s) % 2 === 0 ?
  begin
    half::Int = length(s) ÷ 2
    return s[1:half] === s[half+1:end]
  end :
  return false
end

function range_check(ranges::Vector{Int}, validity_check::Base.Callable)::Int
  count::Int = 0
  for i in range(ranges..., step=1)
    validity_check(i) ? count += i : nothing
  end
  return count
end

function part1(filepath::String)::Int
  raw = parse_input(filepath)
  return map(r -> range_check(r, is_repeat), raw) |> sum
end

# Part 2 ----

function is_subset_repeat(i::Int)::Bool
  s::String = string(i)
  return (s*s)[2:end-1] |> contains(s)
end

function part2(filepath::String)
  raw = parse_input(filepath)
  return map(r -> range_check(r, is_subset_repeat), raw) |> sum
end

end # module day_02