# sfdx-delete-flow-versions

Node JS CLI app that deletes Inactive Flows from a target Salesforce environment. Flows for each execution are stored in `data/`. Execute Check Only to get the counts and file read outs.

| | filename | description |
|---|---|---|
| 1 | at-risk-flows.json | Flows or PBs that do NOT have an Active version. They will be completely deleted. |
| 2 | flows-by-status.json | Count Flows by Name & Status |
| 3 | inactive-flows.json | All Flows in this list are deleted. |
| 4 | flow-interviews.json | Flow Interviews to be deleted. This tool only deletes interviews of inactive flows. |

# setup

```sh
git clone <repo url.git>

cd sfdx-delete-flow-versions

npm install

# Do not forget the double hyphen between npm start and the options.
npm start -- --username=targetenvusername --checkonly

# Preview only the flow whose DeveloperName is Order_Approval.
npm start -- -u targetenvusername -c -f Order_Approval
```

# options

|   | Name | Required | Description |
|---|---|---|---|
| 1 | -u, --username | Yes | The sfdx username for the target environment. It should be visible locally on your machine using `sfdx force:org:list` |
| 2 | -c, --checkonly | No | Get a list of all obsolete Flows without deleting them. |
| 3 | -m, --include-managed | No | Default FALSE, include flows that belong to namespaces. |
| 4 | -f, --flow-name | No | Limit reports and cleanup to one exact, case-sensitive Flow DeveloperName. Omit this option to include all eligible flows. |

Run with `-c` first and review the four files in `data/`. Removing `-c` deletes the selected inactive versions and their interviews. With `-m`, the name can match flows in multiple namespaces.

# sample stdout

```sh
$ npm start -- -u myusername
> sfdx-delete-flow-versions@1.0.0 start
> node src "-u" "myusername"

config { username: 'myusername', checkonly: undefined }
Username received. Searching local force:org:list for:  myusername
Username confirmed. Proceeding...
flow count 2
deleting:  3017d000000EmRcAAK
done Successfully deleted record: 3017d000000EmRcAAK.

deleting:  3017d000000EmRhAAK
done Successfully deleted record: 3017d000000EmRhAAK.
```