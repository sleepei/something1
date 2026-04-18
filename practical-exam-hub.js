const appState = {
  answered: 0,
  correct: 0,
  total: 40,
  revealed: new Set()
};

const officialScenarios = [
  {
    id: 'bytebooks',
    label: 'Official scenario 1',
    title: 'ByteBooks Online — AWS Web Deployment',
    description: 'Practice Scenario from MOD006125_Practice_Practical_Questions-1.pdf.',
    source: 'Exact questions and exact answers from the attached official practice practical PDF.',
    artefacts: [
      {
        title: 'IAM Policy — Web Developer Access',
        content: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:PutObject",
        "s3:ListBucket"
      ],
      "Resource": [
        "arn:aws:s3:::bytebooks-website",
        "arn:aws:s3:::bytebooks-website/*"
      ]
    },
    {
      "Effect": "Deny",
      "Action": "s3:DeleteBucket",
      "Resource": "arn:aws:s3:::bytebooks-website"
    }
  ]
}`
      },
      {
        title: 'VPC Design',
        content: `VPC CIDR: 10.0.0.0/16
Public Subnet: 10.0.1.0/24 (eu-west-2a)
Private Subnet: 10.0.2.0/24 (eu-west-2a)`
      },
      {
        title: 'Security Group — Web Server (sg-bytebooks)',
        content: `Inbound Rules:
HTTP TCP 80 0.0.0.0/0
SSH TCP 22 10.0.0.0/16

Outbound Rules:
All Traffic All All 0.0.0.0/0`
      },
      {
        title: 'EC2 Launch Command + User Data',
        content: `aws ec2 run-instances \\
 --image-id ami-0abcdef1234567890 \\
 --instance-type t3.micro \\
 --key-name bytebooks-key \\
 --subnet-id subnet-pub01 \\
 --security-group-ids sg-bytebooks \\
 --user-data file://install.sh

#!/bin/bash
yum update -y
yum install -y httpd
systemctl start httpd
systemctl enable httpd
aws s3 sync s3://bytebooks-website/html /var/www/html`
      },
      {
        title: 'CLI Output — Running Instance',
        content: `{
  "InstanceId": "i-0bb1234567example",
  "InstanceType": "t3.micro",
  "State": {"Name": "running"},
  "PublicIpAddress": "52.56.78.90",
  "PrivateIpAddress": "10.0.1.42",
  "SubnetId": "subnet-pub01"
}`
      }
    ],
    questions: [
      {
        type: 'Ordering',
        marks: 2,
        text: 'Order the steps to deploy the ByteBooks web server on AWS. Place these steps in the correct sequence:',
        items: [
          'Launch the EC2 instance with the aws ec2 run-instances command',
          'Create the VPC with CIDR block 10.0.0.0/16',
          'Create the public and private subnets',
          'Create and attach an Internet Gateway, then configure the public route table',
          'Create the security group sg-bytebooks with HTTP and SSH rules',
          'Test the website by browsing to the instance\'s public IP address'
        ],
        answer: '1. Create the VPC with CIDR block 10.0.0.0/16 → 2. Create the public and private subnets → 3. Create and attach an Internet Gateway, then configure the public route table → 4. Create the security group sg-bytebooks with HTTP and SSH rules → 5. Launch the EC2 instance with the aws ec2 run-instances command → 6. Test the website by browsing to the instance\'s public IP address.'
      },
      {
        type: 'Matching',
        marks: 2,
        text: 'Match each component of the EC2 launch command to its purpose.',
        items: [
          '--image-id ami-0abcdef1234567890 → ?',
          '--instance-type t3.micro → ?',
          '--key-name bytebooks-key → ?',
          '--user-data file://install.sh → ?'
        ],
        answer: '--image-id → C. Specifies the Amazon Machine Image template; --instance-type → D. Defines the vCPU and memory resources; --key-name → A. Sets the SSH key pair for remote access; --user-data → B. Provides a bootstrap script to run at first boot.'
      },
      {
        type: 'Fill in the Blank',
        marks: 2,
        text: 'Complete the CLI command to connect to the ByteBooks web server via SSH: ssh -i _______________.pem ec2-user@52.56.78.90',
        answer: 'bytebooks-key'
      },
      {
        type: 'Multiple Answer',
        marks: 2,
        text: 'Based on the sg-bytebooks security group rules, which types of inbound traffic are permitted? (Select ALL that apply)',
        options: [
          'A. HTTP traffic from any IP address on port 80',
          'B. HTTPS traffic from any IP address on port 443',
          'C. SSH traffic from any IP within the VPC (10.0.0.0/16) on port 22',
          'D. SSH traffic from any IP address on the internet on port 22'
        ],
        answer: 'A and C'
      },
      {
        type: 'True/False',
        marks: 2,
        text: 'The User Data script (install.sh) will re-execute automatically every time the EC2 instance is rebooted.',
        options: ['True', 'False'],
        answer: 'False'
      },
      {
        type: 'Multiple Choice',
        marks: 2,
        text: 'A web developer with the IAM policy shown above runs aws s3 rb s3://bytebooks-website --force. What is the outcome?',
        options: [
          'A. The bucket is deleted successfully',
          'B. The bucket contents are deleted but the bucket remains',
          'C. The request is denied because of the explicit Deny on s3:DeleteBucket',
          'D. The request is queued for admin approval'
        ],
        answer: 'C. The request is denied because of the explicit Deny on s3:DeleteBucket'
      },
      {
        type: 'Ordering',
        marks: 2,
        text: 'The website is not loading in a browser despite the instance being in the "running" state. Order the troubleshooting steps from first to last.',
        items: [
          'SSH into the instance and run systemctl status httpd to check Apache',
          'Verify the security group allows inbound HTTP on port 80',
          'Check the route table has a route to the Internet Gateway',
          'Examine /var/log/cloud-init-output.log for User Data script errors',
          'Confirm the instance has a public IP address'
        ],
        answer: '1. Verify the security group allows inbound HTTP on port 80 → 2. Check the route table has a route to the Internet Gateway → 3. Confirm the instance has a public IP address → 4. SSH into the instance and run systemctl status httpd to check Apache → 5. Examine /var/log/cloud-init-output.log for User Data script errors.'
      },
      {
        type: 'Fill in the Blank',
        marks: 2,
        text: 'The instance\'s private IP is 10.0.1.42. Based on the VPC design, this instance is in the _______ subnet.',
        answer: 'Public'
      },
      {
        type: 'Multiple Fill in the Blanks',
        marks: 2,
        text: 'Complete the AWS CLI command to check the details of the running instance: aws _______ _______ --instance-ids i-0bb1234567example',
        answer: 'ec2 and describe-instances'
      },
      {
        type: 'Matching',
        marks: 2,
        text: 'Match each statement to either Security Group or Network ACL.',
        items: [
          'Stateful — return traffic is automatically allowed',
          'Operates at the subnet level',
          'Operates at the instance level',
          'Stateless — return traffic must be explicitly allowed'
        ],
        answer: 'Stateful → Security Group; Operates at subnet level → Network ACL; Operates at instance level → Security Group; Stateless → Network ACL.'
      }
    ]
  },
  {
    id: 'medistore',
    label: 'Official scenario 2',
    title: 'MediStore — Cloud Deployment',
    description: 'Scenario 1 from the exam prep bundle.',
    source: 'Exact questions from the attached prep bundle scenario text. Answers are derived from the same official artefacts and prep notes in the PDF.',
    artefacts: [
      {
        title: 'IAM Policy',
        content: `{
  "Effect":"Allow",
  "Action":["ec2:DescribeInstances","ec2:StartInstances"],
  "Resource":"*"
},
{
  "Effect":"Deny",
  "Action":"ec2:StopInstances",
  "Resource":"*"
}`
      },
      {
        title: 'EC2 Launch Command',
        content: `aws ec2 run-instances --image-id ami-123abc --instance-type t2.micro --subnet-id subnet-private --security-group-ids Web-SG`
      },
      {
        title: 'User Data Script',
        content: `#!/bin/bash
dnf install -y httpd
systemctl start httpd
systemctl enable httpd`
      },
      {
        title: 'CLI Output',
        content: `{
  "InstanceId":"i-abc123",
  "State":{"Name":"running"},
  "PublicIpAddress":null,
  "SubnetId":"subnet-private"
}`
      }
    ],
    questions: [
      {
        type: 'Multiple Choice',
        marks: 2,
        text: 'Why is the web server not accessible from the internet?',
        options: ['A. IAM issue', 'B. Instance stopped', 'C. Private subnet', 'D. Apache missing'],
        answer: 'C. Private subnet'
      },
      {
        type: 'Multiple Answer',
        marks: 2,
        text: 'Which components enable high availability? (Select ALL)',
        options: ['A. Multi-AZ RDS', 'B. Auto Scaling', 'C. Single instance', 'D. Load Balancer'],
        answer: 'A, B, and D'
      },
      {
        type: 'Fill in the Blank',
        marks: 2,
        text: 'aws ec2 ________ --instance-ids i-abc123',
        answer: 'describe-instances'
      },
      {
        type: 'True/False',
        marks: 2,
        text: 'Instance receives public IP automatically.',
        options: ['True', 'False'],
        answer: 'False'
      },
      {
        type: 'Multiple Choice',
        marks: 2,
        text: 'What happens when stop-instances runs?',
        options: ['A Stops', 'B Denied', 'C Restart', 'D Nothing'],
        answer: 'B. Denied'
      },
      {
        type: 'Ordering',
        marks: 2,
        text: 'Order steps: VPC, Subnet, SG, EC2, RDS',
        items: ['VPC', 'Subnet', 'SG', 'EC2', 'RDS'],
        answer: 'VPC → Subnet → SG → EC2 → RDS'
      },
      {
        type: 'Multiple Answer',
        marks: 2,
        text: 'DB access rules? (Select ALL)',
        options: ['A Internet', 'B Web-SG', 'C Private subnet', 'D Public IP'],
        answer: 'B and C'
      },
      {
        type: 'Fill in the Blank',
        marks: 2,
        text: 'EBS is ______ storage',
        answer: 'block'
      },
      {
        type: 'Ordering',
        marks: 2,
        text: 'Troubleshoot: SG, route, instance, Apache',
        items: ['SG', 'route', 'instance', 'Apache'],
        answer: 'SG → route → instance → Apache'
      },
      {
        type: 'Matching',
        marks: 2,
        text: 'Match SG vs NACL properties',
        items: ['Stateful', 'Stateless', 'Subnet level', 'Instance level'],
        answer: 'Security Group: Stateful, Instance level. Network ACL: Stateless, Subnet level.'
      }
    ]
  },
  {
    id: 'finanalytics',
    label: 'Official scenario 3',
    title: 'FinAnalytics — Data Platform',
    description: 'Scenario 2 from the exam prep bundle.',
    source: 'Exact question wording from the attached prep bundle scenario text.',
    artefacts: [
      {
        title: 'Artefact 1 — Lambda Function',
        content: `import boto3
region = 'us-east-1'
instances = ['i-abc123']
ec2 = boto3.client('ec2', region_name=region)

def lambda_handler(event, context):
    ec2.stop_instances(InstanceIds=instances)`
      },
      {
        title: 'Artefact 2 — EventBridge Rule',
        content: `rate(1 minute)`
      },
      {
        title: 'Artefact 3 — EC2 + EBS',
        content: `Instance ID: i-abc123
Device: /dev/sdf
Mount: /mnt/data`
      },
      {
        title: 'Artefact 4 — CLI Output',
        content: `{
  "InstanceId":"i-abc123",
  "State":{"Name":"running"}
}`
      },
      {
        title: 'Artefact 5 — Auto Scaling',
        content: `Min: 2
Max: 6
Target CPU: 70%`
      },
      {
        title: 'Artefact 6 — Elastic Beanstalk Environment',
        content: `Healthy
Instances: 2
Load Balancer: Enabled`
      }
    ],
    questions: [
      {
        type: 'Multiple Choice',
        marks: 2,
        text: 'Based on the Lambda function, what is the primary purpose of this automation?',
        options: [
          'A. To start EC2 instances automatically',
          'B. To stop EC2 instances on a schedule',
          'C. To monitor CPU utilisation',
          'D. To create EBS snapshots'
        ],
        answer: 'B. To stop EC2 instances on a schedule'
      },
      {
        type: 'True/False',
        marks: 2,
        text: 'The Lambda function requires a continuously running EC2 instance in order to execute.',
        options: ['True', 'False'],
        answer: 'False'
      },
      {
        type: 'Fill in the Blank',
        marks: 2,
        text: 'Amazon EBS snapshots are stored in __________.',
        answer: 'Amazon S3'
      },
      {
        type: 'Multiple Answer',
        marks: 2,
        text: 'Which steps are required to restore data from an EBS snapshot? (Select ALL that apply)',
        options: [
          'A. Create a new volume from the snapshot',
          'B. Attach the snapshot directly to the EC2 instance',
          'C. Attach the restored volume to an EC2 instance',
          'D. Mount the volume to the file system'
        ],
        answer: 'A, C, and D'
      },
      {
        type: 'Matching',
        marks: 2,
        text: 'Match each AWS service to its primary function.',
        items: [
          'Elastic Beanstalk',
          'AWS Lambda',
          'Amazon EBS',
          'Elastic Load Balancer'
        ],
        answer: 'Elastic Beanstalk → A. Managed application deployment; AWS Lambda → B. Event-driven compute; Amazon EBS → C. Persistent block storage; Elastic Load Balancer → D. Traffic distribution.'
      },
      {
        type: 'Ordering',
        marks: 2,
        text: 'Place the following steps in the correct order to restore data from an EBS snapshot:',
        items: [
          'Create a snapshot',
          'Create a volume from the snapshot',
          'Attach the volume to the instance',
          'Mount the volume'
        ],
        answer: 'Create a snapshot → Create a volume from the snapshot → Attach the volume to the instance → Mount the volume'
      },
      {
        type: 'Multiple Choice',
        marks: 2,
        text: 'Why are two EC2 instances running in the Elastic Beanstalk environment?',
        options: [
          'A. Manual configuration by user',
          'B. Default high availability configuration',
          'C. Lambda function created them',
          'D. IAM policy requirement'
        ],
        answer: 'B. Default high availability configuration'
      },
      {
        type: 'Multiple Answer',
        marks: 2,
        text: 'Under which conditions will Auto Scaling increase the number of instances? (Select ALL that apply)',
        options: [
          'A. CPU utilisation exceeds threshold',
          'B. CloudWatch alarm is triggered',
          'C. Lambda function executes',
          'D. Snapshot is created'
        ],
        answer: 'A and B'
      },
      {
        type: 'Fill in the Blank',
        marks: 2,
        text: 'The device name /dev/sdf represents an attached __________.',
        answer: 'EBS volume device'
      },
      {
        type: 'Ordering',
        marks: 2,
        text: 'An EC2 instance is stopping unexpectedly. Place the troubleshooting steps in the correct order:',
        items: [
          'Check Lambda triggers',
          'Check EventBridge schedule',
          'Check EC2 instance logs',
          'Disable or modify the Lambda function'
        ],
        answer: 'Check EC2 instance logs → Check Lambda triggers → Check EventBridge schedule → Disable or modify the Lambda function'
      }
    ]
  }
];

const generatedScenarios = [
  {
    id: 'streamline',
    label: 'Generated scenario',
    title: 'StreamLine Media — Elastic Platform Recovery Drill',
    description: 'Extra practice scenario built in the same artefact-driven style.',
    source: 'Generated practice set.',
    artefacts: [
      {
        title: 'Artefact 1 — IAM Policy',
        content: `{
  "Effect": "Allow",
  "Action": ["ec2:DescribeInstances", "ec2:CreateSnapshot"],
  "Resource": "*"
},
{
  "Effect": "Deny",
  "Action": "ec2:TerminateInstances",
  "Resource": "*"
}`
      },
      {
        title: 'Artefact 2 — CLI Output',
        content: `{
  "InstanceId": "i-77stream",
  "State": {"Name": "running"},
  "PublicIpAddress": "18.202.44.10",
  "SubnetId": "subnet-public-a"
}`
      },
      {
        title: 'Artefact 3 — Auto Scaling',
        content: `Min: 2
Desired: 2
Max: 5
Scaling policy: add 1 instance when average CPU > 65%`
      },
      {
        title: 'Artefact 4 — Snapshot Recovery Notes',
        content: `1. Create snapshot from volume vol-123
2. Create new volume from snapshot
3. Attach volume to EC2
4. Mount file system`
      },
      {
        title: 'Artefact 5 — Load Balancer Health',
        content: `Targets healthy: 2/2
Listener: HTTP 80
Health check path: /health`
      }
    ],
    questions: [
      {
        type: 'Multiple Choice',
        marks: 2,
        text: 'What action is explicitly blocked by the IAM policy?',
        options: [
          'A. Describing EC2 instances',
          'B. Creating snapshots',
          'C. Terminating instances',
          'D. Reading load balancer health'
        ],
        answer: 'C. Terminating instances'
      },
      {
        type: 'True/False',
        marks: 2,
        text: 'The CLI output shows that the instance is publicly reachable in principle.',
        options: ['True', 'False'],
        answer: 'True'
      },
      {
        type: 'Fill in the Blank',
        marks: 2,
        text: 'The Auto Scaling group will add capacity when average CPU exceeds ________.',
        answer: '65%'
      },
      {
        type: 'Multiple Answer',
        marks: 2,
        text: 'Which steps belong to restoring data from the saved snapshot? (Select ALL that apply)',
        options: [
          'A. Create a new volume from the snapshot',
          'B. Attach the snapshot directly to the instance',
          'C. Attach the restored volume to EC2',
          'D. Mount the file system'
        ],
        answer: 'A, C, and D'
      },
      {
        type: 'Matching',
        marks: 2,
        text: 'Match each item to its function.',
        items: [
          'Auto Scaling policy',
          'Health check path',
          'Snapshot',
          'Explicit Deny'
        ],
        answer: 'Auto Scaling policy → Adds capacity automatically; Health check path → Verifies application health; Snapshot → Point-in-time backup of a volume; Explicit Deny → Overrides any Allow.'
      },
      {
        type: 'Ordering',
        marks: 2,
        text: 'Place the recovery notes in the correct order.',
        items: [
          'Create snapshot from volume',
          'Create new volume from snapshot',
          'Attach volume to EC2',
          'Mount file system'
        ],
        answer: 'Create snapshot from volume → Create new volume from snapshot → Attach volume to EC2 → Mount file system'
      },
      {
        type: 'Multiple Choice',
        marks: 2,
        text: 'Why is the load balancer considered healthy?',
        options: [
          'A. The instance was terminated',
          'B. Two targets passed health checks',
          'C. Desired capacity is zero',
          'D. IAM allows snapshots'
        ],
        answer: 'B. Two targets passed health checks'
      },
      {
        type: 'Multiple Answer',
        marks: 2,
        text: 'Which clues point to availability rather than single-instance design? (Select ALL that apply)',
        options: [
          'A. Min capacity 2',
          'B. Targets healthy 2/2',
          'C. Explicit Deny on terminate',
          'D. Public IP present'
        ],
        answer: 'A and B'
      },
      {
        type: 'Fill in the Blank',
        marks: 2,
        text: 'The subnet shown in the CLI output is __________.',
        answer: 'subnet-public-a'
      },
      {
        type: 'Ordering',
        marks: 2,
        text: 'If users cannot access the app, order a sensible first-pass check.',
        items: [
          'Check load balancer health',
          'Check instance state',
          'Check application health endpoint',
          'Check scaling policy behaviour'
        ],
        answer: 'Check instance state → Check load balancer health → Check application health endpoint → Check scaling policy behaviour'
      }
    ]
  }
];

function createQuestionCard(question, scenarioId, index) {
  const questionId = `${scenarioId}-${index}`;
  const optionsHtml = question.options
    ? `<div class="option-list">${question.options.map(option => `<div class="option-item">${option}</div>`).join('')}</div>`
    : '';

  const itemsSource = question.items
    ? (question.type === 'Matching' ? 'match-list' : 'order-list')
    : '';

  const itemsHtml = question.items
    ? `<div class="${itemsSource}">${question.items.map(item => `<div class="${question.type === 'Matching' ? 'match-item' : 'order-item'}">${item}</div>`).join('')}</div>`
    : '';

  return `
    <article class="question-card">
      <div class="question-top">
        <div>
          <span class="meta-chip">${question.type}</span>
          <span class="meta-chip">${question.marks} marks</span>
        </div>
      </div>
      <p class="question-text">Question ${index + 1} — ${question.text}</p>
      ${optionsHtml}
      ${itemsHtml}
      <div class="question-actions">
        <button class="reveal-btn" data-answer-toggle="${questionId}">Reveal answer</button>
        <button class="toggle-btn" data-mark-correct="${questionId}">Mark as studied</button>
      </div>
      <div class="answer-box" id="${questionId}">
        <p class="answer-label">Correct answer</p>
        <p>${question.answer}</p>
      </div>
    </article>
  `;
}

function createScenarioCard(scenario, isOpen = false) {
  return `
    <article class="scenario-card">
      <div class="scenario-header">
        <div>
          <p class="section-kicker">${scenario.label}</p>
          <h4>${scenario.title}</h4>
          <p>${scenario.description}</p>
        </div>
        <button class="toggle-btn" data-scenario-toggle="${scenario.id}">${isOpen ? 'Hide scenario' : 'Open scenario'}</button>
      </div>
      <div class="scenario-collapsible ${isOpen ? 'open' : ''}" id="scenario-${scenario.id}">
        <div class="scenario-body">
          <div class="note-banner">
            <strong>Source note:</strong> ${scenario.source}
          </div>
          <div class="artefact-grid">
            ${scenario.artefacts.map(artefact => `
              <article class="artefact-card">
                <h5>${artefact.title}</h5>
                <pre>${artefact.content}</pre>
              </article>
            `).join('')}
          </div>
          <div class="question-list">
            ${scenario.questions.map((question, index) => createQuestionCard(question, scenario.id, index)).join('')}
          </div>
          <p class="footer-note">Tip: Treat the artefacts like the real assessment. The answer is usually hiding in a keyword, field, command, or workflow clue.</p>
        </div>
      </div>
    </article>
  `;
}

function renderScenarios() {
  const officialContainer = document.getElementById('officialScenarios');
  const generatedContainer = document.getElementById('generatedScenarios');

  officialContainer.innerHTML = officialScenarios.map((scenario, index) => createScenarioCard(scenario, index === 0)).join('');
  generatedContainer.innerHTML = generatedScenarios.map(scenario => createScenarioCard(scenario, true)).join('');
}

function setupViews() {
  const navButtons = document.querySelectorAll('.side-link');
  const viewSections = document.querySelectorAll('.view-section');

  navButtons.forEach(button => {
    button.addEventListener('click', () => {
      const target = button.dataset.viewTarget;
      navButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      viewSections.forEach(section => {
        const match = section.id === target;
        section.classList.toggle('visible-view', match);
        section.classList.toggle('hidden-view', !match);
      });
    });
  });
}

function setupScenarioToggles() {
  document.addEventListener('click', (event) => {
    const scenarioToggle = event.target.closest('[data-scenario-toggle]');
    if (scenarioToggle) {
      const id = scenarioToggle.dataset.scenarioToggle;
      const content = document.getElementById(`scenario-${id}`);
      const isOpen = content.classList.toggle('open');
      scenarioToggle.textContent = isOpen ? 'Hide scenario' : 'Open scenario';
      return;
    }

    const answerToggle = event.target.closest('[data-answer-toggle]');
    if (answerToggle) {
      const answerId = answerToggle.dataset.answerToggle;
      const answerBox = document.getElementById(answerId);
      const willShow = !answerBox.classList.contains('show');
      answerBox.classList.toggle('show');
      answerToggle.classList.toggle('active', willShow);
      answerToggle.textContent = willShow ? 'Hide answer' : 'Reveal answer';

      if (willShow && !appState.revealed.has(answerId)) {
        appState.revealed.add(answerId);
        appState.answered += 1;
        updateProgress();
      }
      return;
    }

    const studiedToggle = event.target.closest('[data-mark-correct]');
    if (studiedToggle) {
      const active = studiedToggle.classList.toggle('active');
      studiedToggle.textContent = active ? 'Studied ✓' : 'Mark as studied';
      appState.correct += active ? 1 : -1;
      if (appState.correct < 0) appState.correct = 0;
      updateProgress();
    }
  });

  document.getElementById('expandAllOfficial').addEventListener('click', () => {
    officialScenarios.forEach(({ id }) => {
      const content = document.getElementById(`scenario-${id}`);
      const btn = document.querySelector(`[data-scenario-toggle="${id}"]`);
      if (content && btn) {
        content.classList.add('open');
        btn.textContent = 'Hide scenario';
      }
    });
  });

  document.getElementById('collapseAllOfficial').addEventListener('click', () => {
    officialScenarios.forEach(({ id }) => {
      const content = document.getElementById(`scenario-${id}`);
      const btn = document.querySelector(`[data-scenario-toggle="${id}"]`);
      if (content && btn) {
        content.classList.remove('open');
        btn.textContent = 'Open scenario';
      }
    });
  });
}

function updateProgress() {
  document.getElementById('answeredCount').textContent = appState.answered;
  document.getElementById('correctCount').textContent = appState.correct;
  const accuracy = appState.answered === 0 ? 0 : Math.round((appState.correct / appState.answered) * 100);
  document.getElementById('accuracyCount').textContent = `${accuracy}%`;
  document.getElementById('progressBar').style.width = `${Math.min((appState.answered / appState.total) * 100, 100)}%`;
}

function setupThemeToggle() {
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  let theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

  function applyTheme(next) {
    theme = next;
    root.setAttribute('data-theme', theme);
    icon.textContent = theme === 'dark' ? '☀️' : '🌙';
    toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }

  applyTheme('light');

  toggle.addEventListener('click', () => {
    applyTheme(theme === 'dark' ? 'light' : 'dark');
  });
}

renderScenarios();
setupViews();
setupScenarioToggles();
setupThemeToggle();
updateProgress();