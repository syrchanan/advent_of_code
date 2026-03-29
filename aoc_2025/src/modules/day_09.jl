module day_09

filepath = "aoc_2025/src/data/09_sample.txt"

function parse_input(filepath::String)::Vector{Vector{Int}}
  lines = readlines(filepath)
  return split.(lines, ",") .|> (d -> parse.(Int, d))
end

# Part 1 ----

function get_area(v1::Vector{Int}, v2::Vector{Int})::Int
  x1, y1 = v1
  x2, y2 = v2
  return (abs(x2 - x1) + 1) * (abs(y2 - y1) + 1)
end

function all_pairwise_areas(corners::Vector{Vector{Int}})::Vector{Int}
  areas = Int[]
  for i in 1:length(corners)-1, j in i+1:length(corners)
    push!(areas, get_area(corners[i], corners[j]))
  end
  return areas
end

function part1(filepath::String)::Int
  corners = parse_input(filepath)
  return all_pairwise_areas(corners) |> maximum
end

# Part 2 ----

# Steps
# 1. Remove any candidate pairs that have vertex within them (since they will automatically be oob)
# 2. Calculate remaining candidate areas, sort by total area descending
# 3. Iterate through and check for any that overlap overall polygon edges
# 4. First one that doesn't overlap is the largest valid area

function pairwise(points::Vector{Vector{Int}})::Vector{Tuple{Vector{Int},Vector{Int}}}
  pairs = Tuple{Vector{Int},Vector{Int}}[]
  for i in 1:length(points)-1, j in i+1:length(points)
    push!(pairs, (points[i], points[j]))
  end
  return pairs
end

function internal_vertex(v1::Vector{Int}, v2::Vector{Int}, points::Vector{Vector{Int}})::Bool
  x1, y1 = v1
  x2, y2 = v2
  xmin, ymin = min(x1, x2), min(y1, y2)
  xmax, ymax = max(x1, x2), max(y1, y2)
  for p in points
    xp, yp = p
    # if point's X is between xmin and xmax and point's Y is between ymin and ymax
    if (xp > xmin) && (xp < xmax) && (yp > ymin) && (yp < ymax)
      return true # vertex is inside candidate rectangle
    end
  end
  return false
end

function make_edges(points::Vector{Vector{Int}})::Vector{Tuple{Vector{Int},Vector{Int}}}
  # create edges as pairs of points, wrapping around at the end
  return collect(zip(points, circshift(points, -1)))
end

function edge_overlap(v1::Vector{Int}, v2::Vector{Int}, edges::Vector{Tuple{Vector{Int},Vector{Int}}})::Bool
  # deconstruct and standardize candidate rectangle
  x1, y1 = v1
  x2, y2 = v2
  xmin, ymin = min(x1, x2), min(y1, y2)
  xmax, ymax = max(x1, x2), max(y1, y2)
  # xmin,ymin  ----  xmax,ymin
  # |                        |
  # |                        |
  # xmin,ymax  ----  xmax,ymax

  for (e1, e2) in edges
    # deconstruct edge
    ex1, ey1 = e1
    ex2, ey2 = e2
    exmin, eymin = min(ex1, ex2), min(ey1, ey2)
    exmax, eymax = max(ex1, ex2), max(ey1, ey2)

    # vertical looks like (same X)
    # ex1,ey1
    #   |
    # ex2,ey2
    # horizontal looks like (same Y)
    # ex1,ey1 ---- ex2,ey2

    if ey1 === ey2 # horizontal
      if ey1 > ymin && ey1 < ymax && exmin >= xmin && exmax <= xmax
        return true
      end
    else # vertical 
      if ex1 > xmin && ex1 < xmax && eymin >= ymin && eymax <= ymax
        return true
      end
    end
  end
  return false
end

function check_validity(pairs::Vector{Tuple{Vector{Int},Vector{Int}}}, points::Vector{Vector{Int}})::Vector{Tuple{Vector{Int},Vector{Int}}}
  edges = make_edges(points)
  valid = Tuple{Vector{Int},Vector{Int}}[]
  for (v1, v2) in pairs
    if !internal_vertex(v1, v2, points) && !edge_overlap(v1, v2, edges)
      push!(valid, (v1, v2))
    end
  end
  return valid
end

function calculate_areas(pairs::Vector{Tuple{Vector{Int},Vector{Int}}})::Vector{Tuple{Int,Tuple{Vector{Int},Vector{Int}}}}
  areas = Tuple{Int,Tuple{Vector{Int},Vector{Int}}}[]
  for (v1, v2) in pairs
    push!(areas, (get_area(v1, v2), (v1, v2)))
  end
  return areas
end

function part2(filepath::String)::Tuple{Int,Tuple{Vector{Int},Vector{Int}}}
  corners = parse_input(filepath)
  pairs = pairwise(corners)
  valid = check_validity(pairs, corners)
  areas = calculate_areas(valid)
  return sort!(areas, by=x -> x[1], rev=true) |> first
end

end # module day_09
