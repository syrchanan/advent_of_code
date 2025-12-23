module day_05

struct Cafeteria
  ranges::Vector{Vector{Int}}
  ingredients::Vector{Int}
end

# check overlap of vectors and merge if needed
function consolidate(vecs::Vector{Vector{Int}})::Vector{Vector{Int}}
  # init
  consolidated = Vector{Vector{Int}}()
  push!(consolidated, vecs[1])

  for i in 2:length(vecs)
    # get last in consolidated range and check for overlap of next[1] vs last[2]
    (na, nb) = vecs[i]
    (la, lb) = consolidated[end]
    if na <= lb + 1
      lb = max(lb, nb)
      consolidated[end] = [la, lb]
    else
      push!(consolidated, [na, nb])
    end
  end

  return consolidated
end

function parse_input(filepath::String)
  lines = readlines(filepath)
  breakpt = findfirst(d -> d === "", lines)
  ranges = [split(array, "-") for array in lines[begin:breakpt-1]]
  nums = map(r -> parse.(Int, r), ranges) |> sort
  cons_nums = consolidate(nums)
  ingreds = parse.(Int, lines[breakpt+1:end])
  return Cafeteria(cons_nums, ingreds)
end

# Part 1 ----

function check_freshness(caf::Cafeteria)::Int
  count = 0
  for ingred in caf.ingredients
    for range in caf.ranges
      (a, b) = range
      if ingred >= a && ingred <= b
        count += 1
        break
      end
    end
  end
  return count
end

function part1(filepath::String)::Int
  cafeteria = parse_input(filepath)
  return check_freshness(cafeteria)
end

# Part 2 ----

function total_fresh(caf::Cafeteria)::Int
  return map(d -> d[2] - d[1] + 1, caf.ranges) |> sum
end

function part2(filepath::String)::Int
  cafeteria = parse_input(filepath)
  return total_fresh(cafeteria)
end

end # module day_05