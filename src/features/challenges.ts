export interface Challenge {
  title: string;
  task: string;
  starter: string;
  tests: string;
}

export const CHALLENGES: Challenge[] = [
  {
    title: "Sum of even numbers",
    task: "Return the sum of the even numbers in nums.",
    starter: "def sum_even(nums):\n    pass\n",
    tests: "assert sum_even([1,2,3,4]) == 6\nassert sum_even([]) == 0",
  },
  {
    title: "Palindrome",
    task: "Return True if s is a palindrome, ignoring case and spaces.",
    starter: "def is_palindrome(s):\n    pass\n",
    tests: "assert is_palindrome('Kasur rusak') is True\nassert is_palindrome('python') is False",
  },
  {
    title: "Word count",
    task: "Return a dict that maps each lowercase word to its count.",
    starter: "def word_count(text):\n    pass\n",
    tests: "assert word_count('a b A') == {'a': 2, 'b': 1}\nassert word_count('') == {}",
  },
  {
    title: "FizzBuzz",
    task: "Return 'Fizz', 'Buzz', 'FizzBuzz', or n as a string.",
    starter: "def fizzbuzz(n):\n    pass\n",
    tests: "assert fizzbuzz(15) == 'FizzBuzz'\nassert fizzbuzz(9) == 'Fizz'\nassert fizzbuzz(10) == 'Buzz'\nassert fizzbuzz(7) == '7'",
  },
  {
    title: "Bank account",
    task: "Create class Account with balance, deposit(x) and withdraw(x). withdraw raises ValueError if funds are insufficient.",
    starter: "class Account:\n    def __init__(self, balance=0):\n        pass\n",
    tests: "a = Account(10)\na.deposit(5)\nassert a.balance == 15\ntry:\n    a.withdraw(99)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('ValueError expected')",
  },
  {
    title: "Flatten one level",
    task: "Return a flat list containing the items from each inner list in order.",
    starter: "def flatten(groups):\n    pass\n",
    tests: "assert flatten([[1, 2], [3], []]) == [1, 2, 3]\nassert flatten([]) == []",
  },
  {
    title: "Unique sorted words",
    task: "Return a sorted list of unique lowercase words from text.",
    starter: "def unique_words(text):\n    pass\n",
    tests: "assert unique_words('Banana apple banana') == ['apple', 'banana']\nassert unique_words('') == []",
  },
];
