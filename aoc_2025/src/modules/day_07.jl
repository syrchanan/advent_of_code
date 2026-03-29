module day_07

struct Manifold
  start::Int
  splitters::Vector{Vector{Int}}
  nrows::Int
end

function parse_input(filepath::String)
  lines = readlines(filepath)
  start = findmax(split(lines[1], ""))
  rowsplits = [findall.(r"\^", line) for line in lines[2:end]]
  splitters = [[first(r) for r in row] for row in rowsplits]
  return Manifold(start[2], splitters, length(rowsplits))
end

# Part 1 ----

function shoot_beams(lab::Manifold)::Tuple{Set{Int},Int}
  beams = Set{Int}(lab.start)
  nsplits = 0
  for i in 1:lab.nrows
    # go down each row one at a time and update where the beams are
    for splitter in lab.splitters[i]
      if splitter ∈ beams
        # increment splits
        nsplits += 1
        # remove the original beam
        delete!(beams, splitter)
        # beam hits splitter, create new beams to left and right
        push!(beams, [splitter - 1, splitter + 1]...)

      end
    end
  end
  return (beams, nsplits)
end

function part1(filepath::String)::Int
  lab = parse_input(filepath)
  tachyons = shoot_beams(lab)
  return tachyons[2]
end

# Part 2 ----

function count_paths(lab::Manifold)::Dict{Int,Int}
  # instead of a set of beams, we need to track paths
  # thinking we use a dict of col num => count of paths
  beams = Dict{Int,Int}(lab.start => 1)
  for i in 1:lab.nrows
    next_beams = Dict{Int,Int}()
    # iterate across current beams
    for (col, num) in beams
      # check if there is a splitter in this col
      if col ∈ lab.splitters[i]
        # beam hits splitter, create new beams to left and right
        # fetch current counts and add number of parent paths to them
        next_beams[col-1] = get(next_beams, col - 1, 0) + num
        next_beams[col+1] = get(next_beams, col + 1, 0) + num
      else
        # beam continues straight down
        next_beams[col] = get(next_beams, col, 0) + num
      end
    end
    # overwrite with next row update
    beams = next_beams
  end
  return beams
end

function part2(filepath::String)::Int
  lab = parse_input(filepath)
  tachyons = count_paths(lab)
  return values(tachyons) |> sum
end

end # module day_07