# Productivity
## TO DO
show the result on a visual scale
gamify
    score based on number of unique words times number of all words times accuracy 
add sections for risala movie, eg: every 1000 words
Seera
    - Urjuza
    - Seera book, khatem ennebiyin
    - Risala
add Quran, Hadith, seera, ihiya, iman, religions, muqaddimah, little history, aesop, animal farm, alchemist, prince and pauper movie, Kalila and Dimna, Gulistan, flatland, lord of the rings quizzes
    https://www.goodreads.com/list/show/621.Best_children_s_books_EVER
    see books in lfl
remove facebook id from url
test either based on selected sources or any text
every user can view only their own data, admins can see all
remove const USERS_MAP_UI
if opened in messenger or other browsers redirect to chrome
fix book name Krg to KRG or book name in arabic or kurdish
add feedback form so users can report problems with questions
add keyboard shortcuts
practice mode where answers dont save
option page to show whether you want to see wrong and correct answers to quiz and other things
add cefr level and others when click quiz description
answer option picture for children books
some examples of blank questions
some examples of EMQs
refactor filter renderLeaderboard and applyReportFilters into one function
fix all when click on user
fix when you click on quiz score description in detail report, add (all answers, incorrect, correct)
fix link to youtube
add esc do dismiss dialogue boxes
add links to books
import question format accepts both gift and aiken
option for different voices

the test parts: vocabulary, grammar, reading comprehension, listening comprehension, blank
add accuracy for each word
option to have tashkeel or no tashkeel
when google token expires redirect to login page
fix report summary

@@
group exam
    DONE create admin screen
    DONE when button clicked send exam to server
    DONE admin screen only visible by admins
    server checks data if exist return id else add record
    show quiz link
## DONE
leaderboard is done
connect to productivity app
option to select book, chapter, and number of questions
show the mistakes and correct answers after taking the quiz
for kurdish and for arabic too
quiz for risala
quiz for conan
add chiroki ber agrdan
select language for questions
select language for options
update all data to 3 language answer options
rtl and amiri font
risala.js data bug line 818
if video, when you click on the question, it takes you to that part
option to show only mistakes or mistakes and corrects
separate the style as a css file
developmental mode
show filter and summary reports for submissions
multiple users on one gmail account
when logged in show all names
if the email is not in users list then use the gmail account
keep logged in
read sentence
Separate buttons for summary and detail reports
use the time given in add task and not current time
users only can delete their own logs within 24h
word counter
remove listen from Arabic
automate upload to server
2026-07-22 Server Error: Invalid or expired session token. Please re-authenticate.
on refresh stay in same tab
select randomly or sequencially
option for question review, for example: M. Gulala, etc...
remove Language Test: Krg Arabic 09
add to-do list
Score: 45/51 (88.23529411764706%)
filter time by date, today, yesterday, this week, previous week, this month, previous month, this year, previous year, all time
make today summary default
make time filter drop down
problem with wahda athanya
add n/n on leaderboard for quizzes
when selecting source section, show 1 in from questions and show maximum in to questions
make leaderboard sortable
save answers
quiz duration fixed
teachers can add/edit questions
in detail click on question shows correct and incorrect answers
click on student to show detail
show report by word, frequency and accuracy
when clicking on number of words in summary report, it will show word frequecy for the quiz's highlighted words
update number of questions to max of source
check time of quiz, start and end
word frequency filter time
add unique words in summary
add krg arabic grade 7 unit 1
if you have any comments about the questions, please send them in the group: mistakes, ambiguity...
i have uploaded a file that contains a password into github, how to undo that? repository deleted and reuploaded
search question
searched word is in red
when in portrait view show one name in top right but if in landscape view show both names
fix open file color
add script to prompt: for arabic use arabic script, for kurdish use sorani script
when refreshing keep specs for quiz
remove alert when opening file
change question answer language based on question script
put book links
click on username the same as clicking on the 3 dot menu
fix multi user accounts
copy prompt from the program
when clicking on time, show visualisation of quiz time

---
# Commits
---
Commits on Jul 30, 2026
added unique words in summary reports
Commits on Jul 29, 2026
show report by word, frequency and accuracy
click on student to show detail, fixed quiz duration
Commits on Jul 28, 2026
answer details are saved and can be viewed in detail (correct and incorrect)
leaderboard table is sortable
updated number of questions when changing book sections
extended login time
Commits on Jul 27, 2026
report table format visually
added dropdown box for filter time and summary for today is default for reports
Commits on Jul 26, 2026
select questions sequentially from-to
when refreshed stays on same tab
Commits on Jul 21, 2026
added to-do list
text field width fix
button label
Initial commit

# Github Token
??????????????????????????????????????????????????/

# Sharekam
## TO DO
Login
Upload to server
Test
## DONE
Make tabs at the top: Report, Issues, Fixed
Put pictures and a quick description of problems
Voting for urgency of problems


# Montessori
## TO DO
هەموو چێکلیستەکانی تێدابێتکۆبونەوەگەشتتەواوکردنی مەنهەج

وەرگرتنی منداڵ بۆ یەکەم جار

وەرگرتنی مامۆستاچوونە ماڵان

مووچە دابەشکردن بکرێتە ئۆتۆماتیك

ئینڤێنتەری سیستەم

تێستی زمانەکانی کوردی و ئینگلیزی و عەرەبی
## DONE



===
You are an expert curriculum developer and language testing specialist. Your task is to generate a valid JavaScript ES module file containing a vocabulary quiz dataset for a source, following a precise structural specification.

Please generate a dataset for the following source:

* Title: TITLE
* Target number of questions: 100

### STRICT FORMAT REQUIREMENTS:

1. The data must be structured as a JavaScript ES module starting exactly with `export default {` and ending with `};`. Do not wrap it in markdown code blocks unless requested.
2. The `cefr` level must be provided for each question, selecting from standard tiers (A1, A2, B1, B2, C1, C2).
3. Replace all quotation marks within the question with html `<q></q>` tags, and fix any text issues (e.g., misspellings, punctuation, OCR errors).
4. The context sentence must not exceed 20 words.
5. Inside the sentence, the exact target word being tested must be surrounded by single asterisks.
6. Instead of a single field, split the choices into three distinct keys using language codes: `e` (English), `k` (Kurdish), and `a` (Arabic).
7. Each language key must contain a string of 5 options separated strictly by a pipe (`|`) delimiter. The first option (index 0) must always be the correct translation/synonym/short definition, while the remaining 4 are distractors.
8. If the question language and the answer options language are the same, then provide very short definition. If the question language and the answer options language are different, then provide minimum word translation.
9. If the language is Arabic, then remove diacritics.
10. The answer should be a clear synonym and the distractors should be anytonyms or words that don't have the same meaning as the answer.
11. For Arabic questions and answers use Arabic script, for Kurdish questions and answers use Kurdish Sorani script.
12. For the language indicator, it should be the first 2 letters of that language, for example: ku for Kurdish, en for English, ar for Arabic.

### PITFALL AVOIDANCE & DISTRACTOR RULES (CRITICAL):

* **No Length Bias:** Every single option inside the pipe-delimited string must be of a highly uniform length. If the correct option is a single word, all distractors must be single words. If a short phrase is required, all distractors must be phrases of roughly equal word/character count. Never put the highlighted word as an answer option or anywhere in it, always put synonyms.
* **Grammatical Homogeneity:** All 5 options must match the exact part of speech, tense, gender, and grammatical form of the target word so they can seamlessly replace it in the sentence without breaking syntax.

### FULL MODULE MATRIX SCHEMA TEMPLATE:

export default {
"title": "Name Title Case",
"language": "en",   
"chapters": {
"1": [
{
"q": "Context sentence with target word *highlighted* here.",
"v": "B2",
"e": "Correct Option|Distractor 1|Distractor 2|Distractor 3|Distractor 4",
"k": "Kurdish Correct|Kurdish D1|Kurdish D2|Kurdish D3|Kurdish D4",
"a": "Arabic Correct|Arabic D1|Arabic D2|Arabic D3|Arabic D4"
}
]
}
};

Please pick words ranging from intermediate to advanced levels (A1, A2, B1, B2, C1, C2) appropriate to the literature context. Ensure sentences are direct excerpts from the text.