"""Local synthetic verification. Supply TEST_URL, TEST_QUERY and TEST_WORKER_KEY."""
import concurrent.futures
import json
import os
import shlex
import subprocess
import urllib.error
import urllib.request
import uuid

base = os.environ["TEST_URL"].rstrip("/")
sql = shlex.split(os.environ["TEST_QUERY"])
key = os.environ["TEST_WORKER_KEY"]


def query(statement):
    return subprocess.check_output(sql + ["-e", statement], text=True).strip()


def call(route, data=None, headers=None):
    body = json.dumps(data or {}).encode()
    request = urllib.request.Request(base + route, body, {"Content-Type": "application/json", **(headers or {})})
    try:
        result = urllib.request.urlopen(request, timeout=15)
    except urllib.error.HTTPError as error:
        result = error
    with result:
        return result.code, json.load(result)


def worker():
    return call("/rural-followup-worker.php", headers={"X-Pyme360-Worker-Key": key})


lead = {
    "name": "QA sintética", "email": "report@example.invalid",
    "business_name": "Alojamiento ficticio", "privacy_consent": True,
    "source": "indice_pyme360_revision_inicial", "followup_channel": "rural_7p",
    "submission_id": str(uuid.uuid4()), "score_100": 50, "problem": "Datos de prueba",
}
route = "/procesar-lead.php"
assert call(route, {**lead, "privacy_consent": False})[0] == 400
assert call(route, {**lead, "submission_id": "no-valido"})[0] == 400
assert query("SELECT COUNT(*) FROM leads") == "0"
with concurrent.futures.ThreadPoolExecutor(2) as pool:
    results = list(pool.map(lambda _: call(route, lead), range(2)))
assert sorted(code for code, _ in results) == [200, 201], results
assert next(data for code, data in results if code == 200)["duplicate"] is True
assert call(route, lead)[1]["duplicate"] is True
assert call(route, {**lead, "business_name": "Otro contenido"})[0] == 409
assert query("SELECT (SELECT COUNT(*) FROM leads), (SELECT COUNT(*) FROM pyme360_rural_followup)") == "1\t1"
assert call("/rural-followup-worker.php")[0] == 404
first = worker()
# The mock saves a Notion row but drops the create response.
assert first[0] == 200 and first[1]["queue"] == {"uncertain": 1}, first
query("UPDATE pyme360_rural_followup SET next_check_at=NULL")
second = worker()
assert second[0] == 200 and second[1]["queue"] == {"delivered": 1}, second
assert worker()[1]["processed"] == 0
assert query("SELECT COUNT(*) FROM qa_notion") == "1"
separate = call(route, {**lead, "submission_id": str(uuid.uuid4())})
assert separate[0] == 201
assert query("SELECT (SELECT COUNT(*) FROM leads), (SELECT COUNT(*) FROM pyme360_rural_followup)") == "2\t2"
print("OK: privacy and invalid ID blocked; concurrent retry 200+201 and 1 lead/1 queue row;"
      " mismatched retry rejected; worker unauthorized rejected; uncertain Notion create reconciled"
      " without a duplicate; separate request for same email accepted")
