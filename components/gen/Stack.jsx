export default function Stack() {
  return (
    <dl className="stack">
      <div>
        <dt>
          {"Sign-in"}
        </dt>
        <dd>
          <p>
            <b>
              {"Microsoft Entra ID"}
            </b>
            {"single sign-on with your accounts"}
          </p>
        </dd>
      </div>
      <div>
        <dt>
          {"Application"}
        </dt>
        <dd>
          <p>
            <b>
              {"Next.js"}
            </b>
            {"web front end"}
          </p>
          <p>
            <b>
              {"FastAPI"}
            </b>
            {"services"}
          </p>
          <p>
            <b>
              {"LangGraph"}
            </b>
            {"guided workflow"}
          </p>
        </dd>
      </div>
      <div>
        <dt>
          {"AI and search"}
        </dt>
        <dd>
          <p>
            <b>
              {"Azure OpenAI"}
            </b>
            {"language models"}
          </p>
          <p>
            <b>
              {"Azure AI Search"}
            </b>
            {"document search"}
          </p>
        </dd>
      </div>
      <div>
        <dt>
          {"Records"}
        </dt>
        <dd>
          <p>
            <b>
              {"Cosmos DB"}
            </b>
            {"intake and decision records"}
          </p>
          <p>
            <b>
              {"Redis"}
            </b>
            {"short-lived sessions"}
          </p>
        </dd>
      </div>
    </dl>
  );
}
