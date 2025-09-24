const { submissionModel } = require("../Model/quiz.submission.schema.js");

const findhistory = async (req, res, next) => {
  try {
    const user = req.user; 
    const { grade, Subject, date, from, to } = req.query;
   console.log(grade , Subject)
    let filter = {}
     filter = { user_id: user.id }; 

    if (grade) {
      filter.grade = grade;
    }
    console.log(filter)
    if (Subject) {
      filter.Subject = Subject;
    }

  if (date) {
  const start = new Date(date);
  const end = new Date(date);
  end.setHours(23, 59, 59, 999);

  filter.createdAt = { $gte: start, $lte: end };
}
   if (from && to) {
  filter.createdAt = { 
    $gte: new Date(from), 
    $lte: new Date(new Date(to).setHours(23, 59, 59, 999))
  };
}

    const history = await submissionModel.find(filter);
    if(history.length === 0){
        return next({
            message : "no histroy found "
        })
    }
    res.status(200).json(history);
  } catch (error) {
    next(error); 
  }
};

module.exports = {
  findhistory,
};
