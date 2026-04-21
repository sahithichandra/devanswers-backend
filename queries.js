import mongoose from "mongoose";
import User from "./models/User.js";
import Question from "./models/Question.js";
import Answer from "./models/Answer.js";
import dotenv from "dotenv";

async function query1() {
  // Write code for Query 1 here
  const existingUser = await User.findOne({ email: "robin@example.com" });

  if (existingUser) {
    console.log("User already exists. Skipping create.");
    console.log(existingUser);
    return;
  }

  const user = await User.create({
    name: "Robin",
    email: "robin@example.com",
    password: "hashed_password_7",
    createdAt: new Date("2025-06-25T10:15:00Z"),
  });
  console.log(user);
}

async function query2() {
  // Write code for Query 2 here
  const user = await User.findOne({ email: "alice@example.com" });
  console.log(user);
}

async function query3() {
  // Write code for Query 3 here
  const question = await Question.findOne({ title: "How can I improve the performance of a react app?" });
  console.log(question);
}

async function query4() {
  // Write code for Query 4 here
  const questions = await Question.find({ tags: "javascript" });
  console.log(questions);
}

async function query5() {
  // Write code for Query 5 here
  const questions = await Question.find({ createdAt: { $gt: new Date("2023-04-01") } });
  console.log(questions);
}

async function query6() {
  // Write code for Query 6 here
  const questions = await Question.find({ tags: { $in: ["javascript", "react"] } });
  console.log(questions);
}

async function query7() {
  // Write code for Query 7 here
  const distinctTags = await Question.distinct("tags");
  console.log(distinctTags);
}

async function query8() {
  // Write code for Query 8 here
  const questions = await Question.find({ views: { $gte: 50 } });
  console.log(questions);
}

async function query9() {
  // Write code for Query 9 here
  const answers = await Answer.find({ voteCount: 0 });
  console.log(answers);
}

async function query10() {
  // Write code for Query 10 here
  const answers = await Answer.find({ voteCount: { $gt: 0 } });
  console.log(answers);
}

async function query11() {
  // Write code for Query 11 here
  const users = await User.find({ createdAt: { $gte: new Date("2023-01-01"), $lt: new Date("2023-05-01") } });
  console.log(users);
}

async function query12() {
  // Write code for Query 12 here
  const question = await Question.findOne({ title: "How do I set up routing with react router v6?" });
  let answers = [];
  if (question) {
    answers = await Answer.find({ questionId: question._id }).select("answerText author -_id");
  }
  console.log(answers);
}

async function query13() {
  // Write code for Query 13 here
  const usersWithAnswers = await Answer.distinct("author");
  const usersWithoutAnswers = await User.find({ _id: { $nin: usersWithAnswers } });
  console.log(usersWithoutAnswers);
}

async function query14() {
  // Write code for Query 14 here
  const topQuestions = await Question.find().sort({ upvotes: -1 }).limit(2);
  console.log(topQuestions);
}

async function query15() {
  // Write code for Query 15 here
  const answerCounts = await Answer.aggregate([
    { $group: { _id: "$author", answerCount: { $sum: 1 } } }
  ]);
  console.log(answerCounts);
}

async function query16() {
  // Write code for Query 16 here
  const topUsers = await Answer.aggregate([
    { $group: { _id: "$author", answerCount: { $sum: 1 } } },
    { $sort: { answerCount: -1 } },
    { $limit: 2 }
  ]);
  console.log(topUsers);
}

async function query17() {
  // Write code for Query 17 here
  const existingQuestion = await Question.findOne({
    title: "Why is my async function returning a promise instead of the actual value?",
  });

  if (!existingQuestion) {
    console.log("Question not found. Skipping update.");
    return;
  }

  const result = await Question.updateOne(
    { title: "Why is my async function returning a promise instead of the actual value?" },
    { $set: { tags: ["javascript", "async"] } }
  );
  console.log(result);
}

async function query18() {
  // Write code for Query 18 here
  const existingUser = await User.findOne({ email: "alice@example.com" });

  if (!existingUser) {
    console.log("User not found. Skipping update.");
    return;
  }

  const result = await User.updateOne(
    { email: "alice@example.com" },
    { $set: { name: "Alice Smith" } }
  );
  console.log(result);
}

async function query19() {
  // Write code for Query 19 here
  const result = await User.deleteOne({ email: "jhonny@example.com" });
  console.log(result);
}

async function query20() {
  // Write code for Query 20 here
  const user = await User.findOne({ email: "alice@example.com" });
  let result = { acknowledged: true, deletedCount: 0 };
  if (user) {
    result = await Answer.deleteMany({ author: user._id });
  }
  console.log(result);
}

async function runQueries() {
  printHeader(
    1,
    "Create a user with name Robin, email robin@example.com, password hashed_password_7, and createdAt set to 2025-06-25T10:15:00Z",
  );
  await query1();
  printHeader(2, "Fetch the user with email alice@example.com");
  await query2();
  printHeader(
    3,
    'Fetch question with the title "How can I improve the performance of a react app?"',
  );
  await query3();
  printHeader(4, 'Find all questions tagged with "javascript"');
  await query4();
  printHeader(5, "Retrieve all questions posted after April 1, 2023");
  await query5();
  printHeader(6, "Find all questions tagged with javascript or react");
  await query6();
  printHeader(7, "Find all the distinct tags used in questions");
  await query7();
  printHeader(8, "Retrieve all questions with at least 50 views");
  await query8();
  printHeader(9, "List all answers with a vote count of 0");
  await query9();
  printHeader(10, "Retrieve all answers with a voteCount greater than 0");
  await query10();
  printHeader(
    11,
    "Retrieve all users whose account was created between January 1, 2023 (inclusive) and May 1, 2023 (exclusive)",
  );
  await query11();
  printHeader(
    12,
    'Fetch the answer text and author id of all answers for the question "How do I set up routing with react router v6?"',
  );
  await query12();
  printHeader(13, "Find all users who have not posted any answers");
  await query13();
  printHeader(14, "Find the top two most upvoted questions");
  await query14();
  printHeader(
    15,
    "Retrieve the ids of all users who have posted answers, along with the number of answers they have posted",
  );
  await query15();
  printHeader(16, "Identify the top two users who posted the most answers");
  await query16();
  printHeader(
    17,
    "Update the tags of the question 'Why is my async function returning a promise instead of the actual value?' to ['javascript', 'async']",
  );
  await query17();
  printHeader(
    18,
    "Update the name of the user with email 'alice@example.com' to 'Alice Smith'",
  );
  await query18();
  printHeader(19, "Delete the user with email 'jhonny@example.com'");
  await query19();
  printHeader(
    20,
    "Delete all answers of the user with email 'alice@example.com'",
  );
  await query20();
}

const printHeader = (num, title) => {
  console.log("\n" + "─".repeat(60));
  console.log(`Q${num}. ${title}`);
  console.log("─".repeat(60));
};

async function main() {
  try {
    dotenv.config();
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected successfully to database");
    await runQueries();
  } catch (error) {
    console.error("Failed to connect to database:", error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from database");
  }
}

main();
