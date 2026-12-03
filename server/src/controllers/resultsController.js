import Result from '../models/Result.js';

/**
 * Strictly returns only the authenticated student's own published results.
 * Never accepts arbitrary studentId query/body parameters.
 */
export async function getMyResults(req, res, next) {
  try {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');

    const results = await Result.find({
      student: req.user.id,
      isPublished: true,
    })
      .sort({ createdAt: -1 })
      .lean();

    res.json({
      studentName: req.user.fullName,
      studentId: req.user.studentId,
      standard: req.user.standard,
      division: req.user.division,
      results,
    });
  } catch (err) {
    next(err);
  }
}
