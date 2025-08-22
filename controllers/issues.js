import Issue from "../models/issue.js";

export const createIssue = async (req, res) => {
    try {
      console.log(req.user);
      const issue = new Issue({ ...req.body, assignee: req.user.id });
      await issue.save();
      res.status(201).json(issue);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

export const getIssues = async (req, res) => {
    try {
      const {
        page = 1,
        limit = 10,
        status,
        priority,
        tags,
        q,
        sortBy = "createdAt",
        order = "desc",
      } = req.query;
  
      const filter = {};
      if (status) filter.status = status;
      if (priority) filter.priority = priority;
      if (tags) filter.tags = { $in: tags.split(",") };
      if (q) filter.title = { $regex: q, $options: "i" };
  
      const issues = await Issue.find(filter)
        .sort({ [sortBy]: order === "asc" ? 1 : -1 })
        .skip((page - 1) * limit)
        .limit(Number(limit));
  
      const total = await Issue.countDocuments(filter);
  
      res.json({ data: issues, total });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }

  export const getIssueById = async (req, res) => {
    try {
      const issue = await Issue.findById(req.params.id);
      if (!issue) return res.status(404).json({ message: "Issue not found" });
      console.log("issue",issue);
      res.json(issue);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }

  export const updateIssue =  async (req, res) => {
    try {
      const issue = await Issue.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
      });
      if (!issue) return res.status(404).json({ message: "Issue not found" });
      res.json(issue);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  export const deleteIssue = async (req, res) => {
    try {
      const issue = await Issue.findByIdAndDelete(req.params.id);
      if (!issue) return res.status(404).json({ message: "Issue not found" });
      res.json({ message: "Issue deleted" });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }