import { API_URL } from './config';
import { getNode } from './utils/dom';
import { loadJson } from './utils/fetch';
import { showMessage } from './utils/messages';
import { renderPolls } from './utils/polls';

function hideLoader() {
  const loader = getNode('#loader-fetch');
  loader.hidden = true;
}

async function loadPolls() {
  try {
    const polls = await loadJson(API_URL + '/api/polls');
    return polls;
  } catch (err) {
    showMessage('#message-error');
    return [];
  } finally {
    hideLoader()
  }
}

const polls = await loadPolls();
renderPolls(polls);