const prisma = require('./database');

async function listPublishedPosts() {
  return prisma.post.findMany({
    where: { published: true },
    include: { author: true },
    orderBy: { createdAt: 'desc' },
  });
}

async function findPostById(id) {
  return prisma.post.findUnique({
    where: { id },
    include: { author: true },
  });
}

async function createPost({ title, content, authorId }) {
  const author = await prisma.user.findUnique({ where: { id: authorId } });
  if (!author) return { authorNotFound: true };

  const post = await prisma.post.create({
    data: { title, content, authorId, published: false },
  });

  return { post };
}

async function publishPost(id) {
  const post = await prisma.post.update({
    where: { id },
    data: { published: true },
  });

  return post;
}

module.exports = {
  listPublishedPosts,
  findPostById,
  createPost,
  publishPost,
};
