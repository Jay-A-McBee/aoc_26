use std::collections::hash_map::HashMap;

fn count_instances(input: &str) -> (u64, u64) {
    let mut seen: HashMap<u64, u32> = HashMap::new();

    for line in input.lines() {
        let num = line.trim().parse().expect("input should be a number");
        *seen.entry(num).or_default() += 1;
    }

    let mut entries: Vec<(u64, u32)> = seen.into_iter().collect();

    entries.sort_unstable_by_key(|&(n, count)| (count, n));

    let three_fewest = entries.iter().take(3).map(|(k, _v)| k).product();
    let three_most = entries.iter().rev().take(3).map(|(k, _v)| k).product();

    (three_fewest, three_most)
}

fn main() {
    let input = include_str!("../../../inputs/day-1.txt");

    let (fewest, most) = count_instances(input);

    println!("fewest:{} most:{}", fewest, most);
}

#[cfg(test)]
mod test {
    use super::*;

    static TEST_INPUT: &str = "57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
";

    #[test]
    fn test_count_instances() {
        assert_eq!(count_instances(TEST_INPUT), (193050, 186276));
    }
}
