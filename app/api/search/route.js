import questions from '../../../data/questions.json';

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const keyword = searchParams.get('keyword')?.toLowerCase() || '';

  const filtered = questions.filter((q) =>
    q.question.toLowerCase().includes(keyword)
  );

  return Response.json(filtered);
}
