const postService = require('../services/postService');

async function getPosts(req, res) {
  try {
    const posts = await postService.listPublishedPosts();
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}

async function getPostById(req, res) {
  try {
    const post = await postService.findPostById(parseInt(req.params.id));
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}

async function createPost(req, res) {
  try {
    const { title, content, authorId } = req.body;
    if (!title || !authorId) {
      return res.status(400).json({ error: 'title and authorId are required' });
    }

    const result = await postService.createPost({ title, content, authorId });
    if (result.authorNotFound) return res.status(404).json({ error: 'Author not found' });
    res.status(201).json(result.post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}

async function publishPost(req, res) {
  try {
    const post = await postService.publishPost(parseInt(req.params.id));
    res.json({ message: 'Post published', post });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}

module.exports = {
  getPosts,
  getPostById,
  createPost,
  publishPost,
};
